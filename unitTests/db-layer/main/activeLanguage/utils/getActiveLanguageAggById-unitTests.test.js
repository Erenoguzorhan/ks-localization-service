const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getActiveLanguageAggById module", () => {
  let sandbox;
  let getActiveLanguageAggById;
  let ActiveLanguageStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ActiveLanguage" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getActiveLanguageAggById = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/getActiveLanguageAggById",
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

  describe("getActiveLanguageAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getActiveLanguageAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ActiveLanguageStub.findOne);
      sinon.assert.calledOnce(ActiveLanguageStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getActiveLanguageAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ActiveLanguageStub.findAll);
      sinon.assert.calledOnce(ActiveLanguageStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      ActiveLanguageStub.findOne.resolves(null);
      const result = await getActiveLanguageAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      ActiveLanguageStub.findAll.resolves([]);
      const result = await getActiveLanguageAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      ActiveLanguageStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getActiveLanguageAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      ActiveLanguageStub.findOne.resolves({ getData: () => undefined });
      const result = await getActiveLanguageAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      ActiveLanguageStub.findOne.rejects(new Error("fail"));
      try {
        await getActiveLanguageAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      ActiveLanguageStub.findAll.rejects(new Error("all fail"));
      try {
        await getActiveLanguageAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      ActiveLanguageStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getActiveLanguageAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
