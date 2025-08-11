const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createActiveLanguage module", () => {
  let sandbox;
  let createActiveLanguage;
  let ActiveLanguageStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    lang: "lang_val",
    displayLabel: "displayLabel_val",
    isDefault: "isDefault_val",
    enabled: "enabled_val",
  };
  const mockCreatedActiveLanguage = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      create: sandbox.stub().resolves(mockCreatedActiveLanguage),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createActiveLanguage = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/createActiveLanguage",
      {
        models: { ActiveLanguage: ActiveLanguageStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
          newUUID: newUUIDStub,
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  const getValidInput = (overrides = {}) => ({
    ...baseValidInput,
    ...overrides,
  });

  describe("createActiveLanguage", () => {
    it("should create ActiveLanguage and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createActiveLanguage(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(ActiveLanguageStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if ActiveLanguage.create fails", async () => {
      ActiveLanguageStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createActiveLanguage(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingActiveLanguage",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createActiveLanguage(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createActiveLanguage(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ActiveLanguageStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createActiveLanguage(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createActiveLanguage(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ActiveLanguageStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["lang"];
      try {
        await createActiveLanguage(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include('Field "lang" is required');
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with activeLanguage data", async () => {
      const input = getValidInput();
      await createActiveLanguage(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createActiveLanguage(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingActiveLanguage",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
