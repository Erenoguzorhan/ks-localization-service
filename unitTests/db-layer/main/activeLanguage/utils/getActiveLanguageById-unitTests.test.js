const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getActiveLanguageById module", () => {
  let sandbox;
  let getActiveLanguageById;
  let ActiveLanguageStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ActiveLanguage" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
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

    getActiveLanguageById = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/getActiveLanguageById",
      {
        models: { ActiveLanguage: ActiveLanguageStub },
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

  describe("getActiveLanguageById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getActiveLanguageById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ActiveLanguageStub.findOne);
      sinon.assert.calledWith(
        ActiveLanguageStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getActiveLanguageById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ActiveLanguageStub.findAll);
      sinon.assert.calledWithMatch(ActiveLanguageStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      ActiveLanguageStub.findOne.resolves(null);
      const result = await getActiveLanguageById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      ActiveLanguageStub.findAll.resolves([]);
      const result = await getActiveLanguageById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      ActiveLanguageStub.findOne.rejects(new Error("DB failure"));
      try {
        await getActiveLanguageById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      ActiveLanguageStub.findAll.rejects(new Error("array failure"));
      try {
        await getActiveLanguageById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      ActiveLanguageStub.findOne.resolves({ getData: () => undefined });
      const result = await getActiveLanguageById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      ActiveLanguageStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getActiveLanguageById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
