const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getUserLanguagePreferenceListByQuery module", () => {
  let sandbox;
  let getUserLanguagePreferenceListByQuery;
  let UserLanguagePreferenceStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getUserLanguagePreferenceListByQuery = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/getUserLanguagePreferenceListByQuery",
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

  describe("getUserLanguagePreferenceListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getUserLanguagePreferenceListByQuery({
        isActive: true,
      });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(UserLanguagePreferenceStub.findAll);
      sinon.assert.calledWithMatch(UserLanguagePreferenceStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      UserLanguagePreferenceStub.findAll.resolves(null);

      const result = await getUserLanguagePreferenceListByQuery({
        active: false,
      });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      UserLanguagePreferenceStub.findAll.resolves([]);

      const result = await getUserLanguagePreferenceListByQuery({
        clientId: "xyz",
      });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      UserLanguagePreferenceStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getUserLanguagePreferenceListByQuery({
        active: true,
      });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getUserLanguagePreferenceListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getUserLanguagePreferenceListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      UserLanguagePreferenceStub.findAll.rejects(new Error("findAll failed"));

      try {
        await getUserLanguagePreferenceListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
