const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteUserlanguagepreferenceCommand is exported from main code

describe("DbDeleteUserlanguagepreferenceCommand", () => {
  let DbDeleteUserlanguagepreferenceCommand, dbDeleteUserlanguagepreference;
  let sandbox,
    UserLanguagePreferenceStub,
    getUserLanguagePreferenceByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {};

    getUserLanguagePreferenceByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.userLanguagePreferenceId || 123 };
        this.dbInstance = null;
      }

      loadHookFunctions() {}
      initOwnership() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({ DbDeleteUserlanguagepreferenceCommand, dbDeleteUserlanguagepreference } =
      proxyquire(
        "../../../../src/db-layer/main/userLanguagePreference/dbDeleteUserlanguagepreference",
        {
          models: { UserLanguagePreference: UserLanguagePreferenceStub },
          "./query-cache-classes": {
            UserLanguagePreferenceQueryCacheInvalidator: sandbox.stub(),
          },
          "./utils/getUserLanguagePreferenceById":
            getUserLanguagePreferenceByIdStub,
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          dbCommand: {
            DBSoftDeleteSequelizeCommand: BaseCommandStub,
          },
          common: {
            NotFoundError: class NotFoundError extends Error {
              constructor(msg) {
                super(msg);
                this.name = "NotFoundError";
              }
            },
            HttpServerError: class extends Error {
              constructor(msg, details) {
                super(msg);
                this.details = details;
              }
            },
          },
        },
      ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbDeleteUserlanguagepreferenceCommand({});
      expect(cmd.commandName).to.equal("dbDeleteUserlanguagepreference");
      expect(cmd.objectName).to.equal("userLanguagePreference");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.dbEvent).to.equal(
        "ks-localization-service-dbevent-userlanguagepreference-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteUserlanguagepreferenceCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteUserlanguagepreference", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getUserLanguagePreferenceByIdStub.resolves(mockInstance);

      const input = {
        userLanguagePreferenceId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteUserlanguagepreference(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
