const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getActiveLanguageListByQuery module", () => {
  let sandbox;
  let getActiveLanguageListByQuery;
  let ActiveLanguageStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getActiveLanguageListByQuery = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/getActiveLanguageListByQuery",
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

  describe("getActiveLanguageListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getActiveLanguageListByQuery({ isActive: true });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(ActiveLanguageStub.findAll);
      sinon.assert.calledWithMatch(ActiveLanguageStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      ActiveLanguageStub.findAll.resolves(null);

      const result = await getActiveLanguageListByQuery({ active: false });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      ActiveLanguageStub.findAll.resolves([]);

      const result = await getActiveLanguageListByQuery({ clientId: "xyz" });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      ActiveLanguageStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getActiveLanguageListByQuery({ active: true });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getActiveLanguageListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getActiveLanguageListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      ActiveLanguageStub.findAll.rejects(new Error("findAll failed"));

      try {
        await getActiveLanguageListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
