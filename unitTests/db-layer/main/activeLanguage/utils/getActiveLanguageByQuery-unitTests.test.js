const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getActiveLanguageByQuery module", () => {
  let sandbox;
  let getActiveLanguageByQuery;
  let ActiveLanguageStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test ActiveLanguage",
    getData: () => ({ id: fakeId, name: "Test ActiveLanguage" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getActiveLanguageByQuery = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/getActiveLanguageByQuery",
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

  describe("getActiveLanguageByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getActiveLanguageByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test ActiveLanguage" });
      sinon.assert.calledOnce(ActiveLanguageStub.findOne);
      sinon.assert.calledWith(ActiveLanguageStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      ActiveLanguageStub.findOne.resolves(null);

      const result = await getActiveLanguageByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(ActiveLanguageStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getActiveLanguageByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getActiveLanguageByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      ActiveLanguageStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getActiveLanguageByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingActiveLanguageByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      ActiveLanguageStub.findOne.resolves({ getData: () => undefined });

      const result = await getActiveLanguageByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
