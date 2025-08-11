const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createLocalizationComplianceAudit module", () => {
  let sandbox;
  let createLocalizationComplianceAudit;
  let LocalizationComplianceAuditStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    checkDate: "checkDate_val",
    status: "status_val",
  };
  const mockCreatedLocalizationComplianceAudit = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      create: sandbox.stub().resolves(mockCreatedLocalizationComplianceAudit),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createLocalizationComplianceAudit = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/createLocalizationComplianceAudit",
      {
        models: {
          LocalizationComplianceAudit: LocalizationComplianceAuditStub,
        },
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

  describe("createLocalizationComplianceAudit", () => {
    it("should create LocalizationComplianceAudit and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createLocalizationComplianceAudit(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if LocalizationComplianceAudit.create fails", async () => {
      LocalizationComplianceAuditStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createLocalizationComplianceAudit(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingLocalizationComplianceAudit",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createLocalizationComplianceAudit(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createLocalizationComplianceAudit(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        LocalizationComplianceAuditStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createLocalizationComplianceAudit(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createLocalizationComplianceAudit(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        LocalizationComplianceAuditStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["checkDate"];
      try {
        await createLocalizationComplianceAudit(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include('Field "checkDate" is required');
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with localizationComplianceAudit data", async () => {
      const input = getValidInput();
      await createLocalizationComplianceAudit(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createLocalizationComplianceAudit(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingLocalizationComplianceAudit",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
