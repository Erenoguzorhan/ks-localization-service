const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateLocalizationcomplianceauditCommand is exported from main code
describe("DbCreateLocalizationcomplianceauditCommand", () => {
  let DbCreateLocalizationcomplianceauditCommand,
    dbCreateLocalizationcomplianceaudit;
  let sandbox,
    LocalizationComplianceAuditStub,
    ElasticIndexerStub,
    getLocalizationComplianceAuditByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getLocalizationComplianceAuditByIdStub = sandbox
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

    ({
      DbCreateLocalizationcomplianceauditCommand,
      dbCreateLocalizationcomplianceaudit,
    } = proxyquire(
      "../../../../src/db-layer/main/localizationComplianceAudit/dbCreateLocalizationcomplianceaudit",
      {
        models: {
          LocalizationComplianceAudit: LocalizationComplianceAuditStub,
        },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getLocalizationComplianceAuditById":
          getLocalizationComplianceAuditByIdStub,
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
      const cmd = new DbCreateLocalizationcomplianceauditCommand({});
      expect(cmd.commandName).to.equal("dbCreateLocalizationcomplianceaudit");
      expect(cmd.objectName).to.equal("localizationComplianceAudit");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.dbEvent).to.equal(
        "ks-localization-service-dbevent-localizationcomplianceaudit-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getLocalizationComplianceAuditById and indexData", async () => {
      const cmd = new DbCreateLocalizationcomplianceauditCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getLocalizationComplianceAuditByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing localizationComplianceAudit if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mocklocalizationComplianceAudit = { update: updateStub, getData: () => ({ id: 2 }) };

      LocalizationComplianceAuditStub.findOne = sandbox.stub().resolves(mocklocalizationComplianceAudit);
      LocalizationComplianceAuditStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          id: "id_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateLocalizationcomplianceauditCommand(input);
      await cmd.runDbCommand();

      expect(input.localizationComplianceAudit).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new localizationComplianceAudit if no unique match is found", async () => {
      LocalizationComplianceAuditStub.findOne = sandbox.stub().resolves(null);
      LocalizationComplianceAuditStub.findByPk = sandbox.stub().resolves(null);
      LocalizationComplianceAuditStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          name: "name_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateLocalizationcomplianceauditCommand(input);
      await cmd.runDbCommand();

      expect(input.localizationComplianceAudit).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      LocalizationComplianceAuditStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateLocalizationcomplianceauditCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateLocalizationcomplianceaudit", () => {
    it("should execute successfully and return dbData", async () => {
      LocalizationComplianceAuditStub.create.resolves({
        getData: () => ({ id: 9 }),
      });

      const input = { dataClause: { name: "localizationComplianceAudit" } };
      const result = await dbCreateLocalizationcomplianceaudit(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
