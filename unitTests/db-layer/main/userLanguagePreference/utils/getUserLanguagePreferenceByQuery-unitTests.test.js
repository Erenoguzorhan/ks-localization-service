const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getUserLanguagePreferenceByQuery module", () => {
  let sandbox;
  let getUserLanguagePreferenceByQuery;
  let UserLanguagePreferenceStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test UserLanguagePreference",
    getData: () => ({ id: fakeId, name: "Test UserLanguagePreference" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getUserLanguagePreferenceByQuery = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/getUserLanguagePreferenceByQuery",
      {
        models: { UserLanguagePreference: UserLanguagePreferenceStub },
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

  describe("getUserLanguagePreferenceByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getUserLanguagePreferenceByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test UserLanguagePreference",
      });
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findOne);
      sinon.assert.calledWith(UserLanguagePreferenceStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      UserLanguagePreferenceStub.findOne.resolves(null);

      const result = await getUserLanguagePreferenceByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getUserLanguagePreferenceByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getUserLanguagePreferenceByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      UserLanguagePreferenceStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getUserLanguagePreferenceByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      UserLanguagePreferenceStub.findOne.resolves({ getData: () => undefined });

      const result = await getUserLanguagePreferenceByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
