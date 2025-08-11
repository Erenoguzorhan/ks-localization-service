const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getLocalizationComplianceAuditByQuery module", () => {
  let sandbox;
  let getLocalizationComplianceAuditByQuery;
  let LocalizationComplianceAuditStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test LocalizationComplianceAudit",
    getData: () => ({ id: fakeId, name: "Test LocalizationComplianceAudit" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getLocalizationComplianceAuditByQuery = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/getLocalizationComplianceAuditByQuery",
      {
        models: {
          LocalizationComplianceAudit: LocalizationComplianceAuditStub,
        },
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
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getLocalizationComplianceAuditByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getLocalizationComplianceAuditByQuery({
        id: fakeId,
      });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test LocalizationComplianceAudit",
      });
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findOne);
      sinon.assert.calledWith(LocalizationComplianceAuditStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      LocalizationComplianceAuditStub.findOne.resolves(null);

      const result = await getLocalizationComplianceAuditByQuery({
        id: fakeId,
      });

      expect(result).to.be.null;
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getLocalizationComplianceAuditByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getLocalizationComplianceAuditByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      LocalizationComplianceAuditStub.findOne.rejects(
        new Error("findOne failed"),
      );

      try {
        await getLocalizationComplianceAuditByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      LocalizationComplianceAuditStub.findOne.resolves({
        getData: () => undefined,
      });

      const result = await getLocalizationComplianceAuditByQuery({
        id: fakeId,
      });

      expect(result).to.be.undefined;
    });
  });
});
