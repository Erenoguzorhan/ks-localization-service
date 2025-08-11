const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfActiveLanguageByField module", () => {
  let sandbox;
  let getIdListOfActiveLanguageByField;
  let ActiveLanguageStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      lang: "example-type",
    };

    getIdListOfActiveLanguageByField = proxyquire(
      "../../../../../src/db-layer/main/ActiveLanguage/utils/getIdListOfActiveLanguageByField",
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

  describe("getIdListOfActiveLanguageByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      ActiveLanguageStub["lang"] = "string";
      const result = await getIdListOfActiveLanguageByField(
        "lang",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(ActiveLanguageStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      ActiveLanguageStub["lang"] = "string";
      const result = await getIdListOfActiveLanguageByField(
        "lang",
        "val",
        true,
      );
      const call = ActiveLanguageStub.findAll.getCall(0);
      expect(call.args[0].where["lang"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfActiveLanguageByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      ActiveLanguageStub["lang"] = 123; // expects number

      try {
        await getIdListOfActiveLanguageByField("lang", "wrong-type", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      ActiveLanguageStub.findAll.resolves([]);
      ActiveLanguageStub["lang"] = "string";

      try {
        await getIdListOfActiveLanguageByField("lang", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "ActiveLanguage with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      ActiveLanguageStub.findAll.rejects(new Error("query failed"));
      ActiveLanguageStub["lang"] = "string";

      try {
        await getIdListOfActiveLanguageByField("lang", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
