const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateUserlanguagepreferenceCommand is exported from main code
describe("DbCreateUserlanguagepreferenceCommand", () => {
  let DbCreateUserlanguagepreferenceCommand, dbCreateUserlanguagepreference;
  let sandbox,
    UserLanguagePreferenceStub,
    ElasticIndexerStub,
    getUserLanguagePreferenceByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    UserLanguagePreferenceStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getUserLanguagePreferenceByIdStub = sandbox
      .stub()
      .resolves({ id: 1, name: "Mock Client" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input) {
        this.input = input;
        this.dataClause = input.dataClause || {};
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: 9 };
      }

      async runDbCommand() {}
      async execute() {
        return this.dbData;
      }
      loadHookFunctions() {}
      createEntityCacher() {}
      normalizeSequalizeOps(w) {
        return w;
      }
      createQueryCacheInvalidator() {}
    };

    ({ DbCreateUserlanguagepreferenceCommand, dbCreateUserlanguagepreference } =
      proxyquire(
        "../../../../src/db-layer/main/userLanguagePreference/dbCreateUserlanguagepreference",
        {
          models: { UserLanguagePreference: UserLanguagePreferenceStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getUserLanguagePreferenceById":
            getUserLanguagePreferenceByIdStub,
          dbCommand: { DBCreateSequelizeCommand: BaseCommandStub },
          "./query-cache-classes": {
            ClientQueryCacheInvalidator: sandbox.stub(),
          },
          common: {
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
    it("should assign initial properties", () => {
      const cmd = new DbCreateUserlanguagepreferenceCommand({});
      expect(cmd.commandName).to.equal("dbCreateUserlanguagepreference");
      expect(cmd.objectName).to.equal("userLanguagePreference");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.dbEvent).to.equal(
        "ks-localization-service-dbevent-userlanguagepreference-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getUserLanguagePreferenceById and indexData", async () => {
      const cmd = new DbCreateUserlanguagepreferenceCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getUserLanguagePreferenceByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing userLanguagePreference if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockuserLanguagePreference = { update: updateStub, getData: () => ({ id: 2 }) };

      UserLanguagePreferenceStub.findOne = sandbox.stub().resolves(mockuserLanguagePreference);
      UserLanguagePreferenceStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateUserlanguagepreferenceCommand(input);
      await cmd.runDbCommand();

      expect(input.userLanguagePreference).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new userLanguagePreference if no unique match is found", async () => {
      UserLanguagePreferenceStub.findOne = sandbox.stub().resolves(null);
      UserLanguagePreferenceStub.findByPk = sandbox.stub().resolves(null);
      UserLanguagePreferenceStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateUserlanguagepreferenceCommand(input);
      await cmd.runDbCommand();

      expect(input.userLanguagePreference).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(UserLanguagePreferenceStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      UserLanguagePreferenceStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateUserlanguagepreferenceCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateUserlanguagepreference", () => {
    it("should execute successfully and return dbData", async () => {
      UserLanguagePreferenceStub.create.resolves({
        getData: () => ({ id: 9 }),
      });

      const input = { dataClause: { name: "userLanguagePreference" } };
      const result = await dbCreateUserlanguagepreference(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
