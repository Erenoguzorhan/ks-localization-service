const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("updateLocalizationComplianceAuditById module", () => {
  let sandbox;
  let updateLocalizationComplianceAuditById;
  let LocalizationComplianceAuditStub, ElasticIndexerStub;

  const fakeId = "uuid-123";
  const fakeUpdatedData = {
    id: fakeId,
    name: "Updated LocalizationComplianceAudit",
  };
  const mockDbDoc = { getData: () => fakeUpdatedData };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findOne: sandbox.stub().resolves({ id: fakeId }),
      update: sandbox.stub().resolves([1, [mockDbDoc]]),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    updateLocalizationComplianceAuditById = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/updateLocalizationComplianceAuditById",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
          hexaLogger: { insertError: sandbox.stub() },
        },
        sequelize: { Op: require("sequelize").Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("updateLocalizationComplianceAuditById", () => {
    it("should update record by direct ID", async () => {
      const result = await updateLocalizationComplianceAuditById(fakeId, {
        name: "Updated",
      });
      expect(result).to.deep.equal(fakeUpdatedData);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findOne);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.update);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should extract ID from dataClause if not explicitly provided", async () => {
      const result = await updateLocalizationComplianceAuditById(undefined, {
        id: fakeId,
        name: "Updated",
      });
      expect(result).to.deep.equal(fakeUpdatedData);
    });

    it("should support object-as-ID input", async () => {
      const result = await updateLocalizationComplianceAuditById(
        { id: fakeId },
        { name: "Updated" },
      );
      expect(result).to.deep.equal(fakeUpdatedData);
    });

    it("should support object-as-only-input with ID and dataClause", async () => {
      const result = await updateLocalizationComplianceAuditById({
        id: fakeId,
        name: "Updated",
      });
      expect(result).to.deep.equal(fakeUpdatedData);
    });

    it("should throw BadRequestError if no ID is provided", async () => {
      try {
        await updateLocalizationComplianceAuditById(undefined, {});
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("ID is required");
      }
    });

    it("should throw NotFoundError if no existing record is found", async () => {
      LocalizationComplianceAuditStub.findOne.resolves(null);
      try {
        await updateLocalizationComplianceAuditById(fakeId, {
          name: "Updated",
        });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          `Record with ID ${fakeId} not found`,
        );
      }
    });

    it("should throw NotFoundError if update returns no record", async () => {
      LocalizationComplianceAuditStub.update.resolves([0, []]);
      try {
        await updateLocalizationComplianceAuditById(fakeId, {
          name: "Updated",
        });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include("Record not found for update");
      }
    });

    it("should throw HttpServerError if findOne fails", async () => {
      LocalizationComplianceAuditStub.findOne.rejects(new Error("DB fail"));
      try {
        await updateLocalizationComplianceAuditById(fakeId, {
          name: "Updated",
        });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("DB fail");
      }
    });

    it("should throw HttpServerError if update fails", async () => {
      LocalizationComplianceAuditStub.update.rejects(new Error("update error"));
      try {
        await updateLocalizationComplianceAuditById(fakeId, {
          name: "Updated",
        });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("update error");
      }
    });

    it("should throw HttpServerError if Elastic index fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("elastic error"));
      try {
        await updateLocalizationComplianceAuditById(fakeId, {
          name: "Updated",
        });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("elastic error");
      }
    });
  });
});
