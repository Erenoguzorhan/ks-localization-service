const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getUserLanguagePreferenceAggById module", () => {
  let sandbox;
  let getUserLanguagePreferenceAggById;
  let UserLanguagePreferenceStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test UserLanguagePreference" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getUserLanguagePreferenceAggById = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/getUserLanguagePreferenceAggById",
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

  describe("getUserLanguagePreferenceAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getUserLanguagePreferenceAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findOne);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getUserLanguagePreferenceAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findAll);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      UserLanguagePreferenceStub.findOne.resolves(null);
      const result = await getUserLanguagePreferenceAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      UserLanguagePreferenceStub.findAll.resolves([]);
      const result = await getUserLanguagePreferenceAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      UserLanguagePreferenceStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getUserLanguagePreferenceAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      UserLanguagePreferenceStub.findOne.resolves({ getData: () => undefined });
      const result = await getUserLanguagePreferenceAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      UserLanguagePreferenceStub.findOne.rejects(new Error("fail"));
      try {
        await getUserLanguagePreferenceAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      UserLanguagePreferenceStub.findAll.rejects(new Error("all fail"));
      try {
        await getUserLanguagePreferenceAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      UserLanguagePreferenceStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getUserLanguagePreferenceAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingUserLanguagePreferenceAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
