const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getLocalizationComplianceAuditAggById module", () => {
  let sandbox;
  let getLocalizationComplianceAuditAggById;
  let LocalizationComplianceAuditStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test LocalizationComplianceAudit" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getLocalizationComplianceAuditAggById = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/getLocalizationComplianceAuditAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getLocalizationComplianceAuditAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getLocalizationComplianceAuditAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findOne);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getLocalizationComplianceAuditAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findAll);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      LocalizationComplianceAuditStub.findOne.resolves(null);
      const result = await getLocalizationComplianceAuditAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      LocalizationComplianceAuditStub.findAll.resolves([]);
      const result = await getLocalizationComplianceAuditAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      LocalizationComplianceAuditStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getLocalizationComplianceAuditAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      LocalizationComplianceAuditStub.findOne.resolves({
        getData: () => undefined,
      });
      const result = await getLocalizationComplianceAuditAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      LocalizationComplianceAuditStub.findOne.rejects(new Error("fail"));
      try {
        await getLocalizationComplianceAuditAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      LocalizationComplianceAuditStub.findAll.rejects(new Error("all fail"));
      try {
        await getLocalizationComplianceAuditAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      LocalizationComplianceAuditStub.getCqrsJoins.rejects(
        new Error("joins fail"),
      );
      try {
        await getLocalizationComplianceAuditAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
