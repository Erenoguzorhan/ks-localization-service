const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateActivelanguageCommand is exported from main code
describe("DbCreateActivelanguageCommand", () => {
  let DbCreateActivelanguageCommand, dbCreateActivelanguage;
  let sandbox,
    ActiveLanguageStub,
    ElasticIndexerStub,
    getActiveLanguageByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ActiveLanguageStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getActiveLanguageByIdStub = sandbox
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

    ({ DbCreateActivelanguageCommand, dbCreateActivelanguage } = proxyquire(
      "../../../../src/db-layer/main/activeLanguage/dbCreateActivelanguage",
      {
        models: { ActiveLanguage: ActiveLanguageStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getActiveLanguageById": getActiveLanguageByIdStub,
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
      const cmd = new DbCreateActivelanguageCommand({});
      expect(cmd.commandName).to.equal("dbCreateActivelanguage");
      expect(cmd.objectName).to.equal("activeLanguage");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.dbEvent).to.equal(
        "ks-localization-service-dbevent-activelanguage-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getActiveLanguageById and indexData", async () => {
      const cmd = new DbCreateActivelanguageCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getActiveLanguageByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing activeLanguage if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockactiveLanguage = { update: updateStub, getData: () => ({ id: 2 }) };

      ActiveLanguageStub.findOne = sandbox.stub().resolves(mockactiveLanguage);
      ActiveLanguageStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          id: "id_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateActivelanguageCommand(input);
      await cmd.runDbCommand();

      expect(input.activeLanguage).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new activeLanguage if no unique match is found", async () => {
      ActiveLanguageStub.findOne = sandbox.stub().resolves(null);
      ActiveLanguageStub.findByPk = sandbox.stub().resolves(null);
      ActiveLanguageStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          name: "name_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateActivelanguageCommand(input);
      await cmd.runDbCommand();

      expect(input.activeLanguage).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(ActiveLanguageStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      ActiveLanguageStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateActivelanguageCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateActivelanguage", () => {
    it("should execute successfully and return dbData", async () => {
      ActiveLanguageStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "activeLanguage" } };
      const result = await dbCreateActivelanguage(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
