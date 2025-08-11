const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getLocalizationComplianceAuditCountByQuery module", () => {
  let sandbox;
  let getLocalizationComplianceAuditCountByQuery;
  let LocalizationComplianceAuditStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      count: sandbox.stub(),
      sum: sandbox.stub(),
      avg: sandbox.stub(),
      min: sandbox.stub(),
      max: sandbox.stub(),
    };

    getLocalizationComplianceAuditCountByQuery = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/getLocalizationComplianceAuditStatsByQuery",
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
          hexaLogger: { insertError: sandbox.stub() },
        },
        sequelize: { Op: require("sequelize").Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getLocalizationComplianceAuditCountByQuery", () => {
    const query = { isActive: true };

    it("should return count if stats is ['count']", async () => {
      LocalizationComplianceAuditStub.count.resolves(10);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "count",
      ]);
      expect(result).to.equal(10);
    });

    it("should return single sum result if stats is ['sum(price)']", async () => {
      LocalizationComplianceAuditStub.sum.resolves(100);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "sum(price)",
      ]);
      expect(result).to.equal(100);
    });

    it("should return single avg result if stats is ['avg(score)']", async () => {
      LocalizationComplianceAuditStub.avg.resolves(42);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "avg(score)",
      ]);
      expect(result).to.equal(42);
    });

    it("should return single min result if stats is ['min(height)']", async () => {
      LocalizationComplianceAuditStub.min.resolves(1);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "min(height)",
      ]);
      expect(result).to.equal(1);
    });

    it("should return single max result if stats is ['max(weight)']", async () => {
      LocalizationComplianceAuditStub.max.resolves(99);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "max(weight)",
      ]);
      expect(result).to.equal(99);
    });

    it("should return object for multiple stats", async () => {
      LocalizationComplianceAuditStub.count.resolves(5);
      LocalizationComplianceAuditStub.sum.resolves(150);
      LocalizationComplianceAuditStub.avg.resolves(75);

      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "count",
        "sum(price)",
        "avg(score)",
      ]);

      expect(result).to.deep.equal({
        count: 5,
        "sum-price": 150,
        "avg-score": 75,
      });
    });

    it("should fallback to count if stats is empty", async () => {
      LocalizationComplianceAuditStub.count.resolves(7);
      const result = await getLocalizationComplianceAuditCountByQuery(
        query,
        [],
      );
      expect(result).to.equal(7);
    });

    it("should fallback to count if stats has no valid entry", async () => {
      LocalizationComplianceAuditStub.count.resolves(99);
      const result = await getLocalizationComplianceAuditCountByQuery(query, [
        "unknown()",
      ]);
      expect(result).to.equal(99);
    });

    it("should wrap error in HttpServerError if count fails", async () => {
      LocalizationComplianceAuditStub.count.rejects(new Error("count failed"));
      try {
        await getLocalizationComplianceAuditCountByQuery(query, ["count"]);
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditStatsByQuery",
        );
        expect(err.details.message).to.equal("count failed");
      }
    });

    it("should wrap error in HttpServerError if sum fails", async () => {
      LocalizationComplianceAuditStub.sum.rejects(new Error("sum failed"));
      try {
        await getLocalizationComplianceAuditCountByQuery(query, ["sum(price)"]);
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("sum failed");
      }
    });
  });
});
