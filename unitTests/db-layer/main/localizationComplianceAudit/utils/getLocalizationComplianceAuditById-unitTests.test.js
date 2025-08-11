const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getLocalizationComplianceAuditById module", () => {
  let sandbox;
  let getLocalizationComplianceAuditById;
  let LocalizationComplianceAuditStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test LocalizationComplianceAudit" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getLocalizationComplianceAuditById = proxyquire(
      "../../../../../src/db-layer/main/LocalizationComplianceAudit/utils/getLocalizationComplianceAuditById",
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

  describe("getLocalizationComplianceAuditById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getLocalizationComplianceAuditById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findOne);
      sinon.assert.calledWith(
        LocalizationComplianceAuditStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getLocalizationComplianceAuditById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.findAll);
      sinon.assert.calledWithMatch(LocalizationComplianceAuditStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      LocalizationComplianceAuditStub.findOne.resolves(null);
      const result = await getLocalizationComplianceAuditById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      LocalizationComplianceAuditStub.findAll.resolves([]);
      const result = await getLocalizationComplianceAuditById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      LocalizationComplianceAuditStub.findOne.rejects(new Error("DB failure"));
      try {
        await getLocalizationComplianceAuditById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      LocalizationComplianceAuditStub.findAll.rejects(
        new Error("array failure"),
      );
      try {
        await getLocalizationComplianceAuditById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      LocalizationComplianceAuditStub.findOne.resolves({
        getData: () => undefined,
      });
      const result = await getLocalizationComplianceAuditById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      LocalizationComplianceAuditStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getLocalizationComplianceAuditById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
