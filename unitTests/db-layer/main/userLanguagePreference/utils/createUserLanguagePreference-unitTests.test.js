const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createUserLanguagePreference module", () => {
  let sandbox;
  let createUserLanguagePreference;
  let UserLanguagePreferenceStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    userId: "userId_val",
    lang: "lang_val",
    source: "source_val",
    lastChangedAt: "lastChangedAt_val",
  };
  const mockCreatedUserLanguagePreference = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      create: sandbox.stub().resolves(mockCreatedUserLanguagePreference),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createUserLanguagePreference = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/createUserLanguagePreference",
      {
        models: { UserLanguagePreference: UserLanguagePreferenceStub },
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

  describe("createUserLanguagePreference", () => {
    it("should create UserLanguagePreference and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createUserLanguagePreference(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(UserLanguagePreferenceStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if UserLanguagePreference.create fails", async () => {
      UserLanguagePreferenceStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createUserLanguagePreference(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingUserLanguagePreference",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createUserLanguagePreference(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createUserLanguagePreference(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        UserLanguagePreferenceStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createUserLanguagePreference(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createUserLanguagePreference(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        UserLanguagePreferenceStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["userId"];
      try {
        await createUserLanguagePreference(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include('Field "userId" is required');
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with userLanguagePreference data", async () => {
      const input = getValidInput();
      await createUserLanguagePreference(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createUserLanguagePreference(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingUserLanguagePreference",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
