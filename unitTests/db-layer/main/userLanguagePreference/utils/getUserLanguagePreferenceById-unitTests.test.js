const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getUserLanguagePreferenceById module", () => {
  let sandbox;
  let getUserLanguagePreferenceById;
  let UserLanguagePreferenceStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test UserLanguagePreference" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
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

    getUserLanguagePreferenceById = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/getUserLanguagePreferenceById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getUserLanguagePreferenceById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getUserLanguagePreferenceById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findOne);
      sinon.assert.calledWith(
        UserLanguagePreferenceStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getUserLanguagePreferenceById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findAll);
      sinon.assert.calledWithMatch(UserLanguagePreferenceStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      UserLanguagePreferenceStub.findOne.resolves(null);
      const result = await getUserLanguagePreferenceById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      UserLanguagePreferenceStub.findAll.resolves([]);
      const result = await getUserLanguagePreferenceById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      UserLanguagePreferenceStub.findOne.rejects(new Error("DB failure"));
      try {
        await getUserLanguagePreferenceById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      UserLanguagePreferenceStub.findAll.rejects(new Error("array failure"));
      try {
        await getUserLanguagePreferenceById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      UserLanguagePreferenceStub.findOne.resolves({ getData: () => undefined });
      const result = await getUserLanguagePreferenceById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      UserLanguagePreferenceStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getUserLanguagePreferenceById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
