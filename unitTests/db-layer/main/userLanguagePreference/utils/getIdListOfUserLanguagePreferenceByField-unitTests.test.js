const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfUserLanguagePreferenceByField module", () => {
  let sandbox;
  let getIdListOfUserLanguagePreferenceByField;
  let UserLanguagePreferenceStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      userId: "example-type",
    };

    getIdListOfUserLanguagePreferenceByField = proxyquire(
      "../../../../../src/db-layer/main/UserLanguagePreference/utils/getIdListOfUserLanguagePreferenceByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfUserLanguagePreferenceByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      UserLanguagePreferenceStub["userId"] = "string";
      const result = await getIdListOfUserLanguagePreferenceByField(
        "userId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(UserLanguagePreferenceStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      UserLanguagePreferenceStub["userId"] = "string";
      const result = await getIdListOfUserLanguagePreferenceByField(
        "userId",
        "val",
        true,
      );
      const call = UserLanguagePreferenceStub.findAll.getCall(0);
      expect(call.args[0].where["userId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfUserLanguagePreferenceByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      UserLanguagePreferenceStub["userId"] = 123; // expects number

      try {
        await getIdListOfUserLanguagePreferenceByField(
          "userId",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      UserLanguagePreferenceStub.findAll.resolves([]);
      UserLanguagePreferenceStub["userId"] = "string";

      try {
        await getIdListOfUserLanguagePreferenceByField(
          "userId",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "UserLanguagePreference with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      UserLanguagePreferenceStub.findAll.rejects(new Error("query failed"));
      UserLanguagePreferenceStub["userId"] = "string";

      try {
        await getIdListOfUserLanguagePreferenceByField("userId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
