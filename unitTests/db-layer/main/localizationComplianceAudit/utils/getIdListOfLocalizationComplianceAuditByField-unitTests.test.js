const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfLocalizationComplianceAuditByField module", () => {
  let sandbox;
  let getIdListOfLocalizationComplianceAuditByField;
  let LocalizationComplianceAuditStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      checkDate: "example-type",
    };

    getIdListOfLocalizationComplianceAuditByField = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/getIdListOfLocalizationComplianceAuditByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfLocalizationComplianceAuditByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      LocalizationComplianceAuditStub["checkDate"] = "string";
      const result = await getIdListOfLocalizationComplianceAuditByField(
        "checkDate",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      LocalizationComplianceAuditStub["checkDate"] = "string";
      const result = await getIdListOfLocalizationComplianceAuditByField(
        "checkDate",
        "val",
        true,
      );
      const call = LocalizationComplianceAuditStub.findAll.getCall(0);
      expect(call.args[0].where["checkDate"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfLocalizationComplianceAuditByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      LocalizationComplianceAuditStub["checkDate"] = 123; // expects number

      try {
        await getIdListOfLocalizationComplianceAuditByField(
          "checkDate",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      LocalizationComplianceAuditStub.findAll.resolves([]);
      LocalizationComplianceAuditStub["checkDate"] = "string";

      try {
        await getIdListOfLocalizationComplianceAuditByField(
          "checkDate",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "LocalizationComplianceAudit with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      LocalizationComplianceAuditStub.findAll.rejects(
        new Error("query failed"),
      );
      LocalizationComplianceAuditStub["checkDate"] = "string";

      try {
        await getIdListOfLocalizationComplianceAuditByField(
          "checkDate",
          "test",
          false,
        );
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
