const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteLocalizationcomplianceauditCommand is exported from main code

describe("DbDeleteLocalizationcomplianceauditCommand", () => {
  let DbDeleteLocalizationcomplianceauditCommand,
    dbDeleteLocalizationcomplianceaudit;
  let sandbox,
    LocalizationComplianceAuditStub,
    getLocalizationComplianceAuditByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {};

    getLocalizationComplianceAuditByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.localizationComplianceAuditId || 123 };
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

    ({
      DbDeleteLocalizationcomplianceauditCommand,
      dbDeleteLocalizationcomplianceaudit,
    } = proxyquire(
      "../../../../src/db-layer/main/localizationComplianceAudit/dbDeleteLocalizationcomplianceaudit",
      {
        models: {
          LocalizationComplianceAudit: LocalizationComplianceAuditStub,
        },
        "./query-cache-classes": {
          LocalizationComplianceAuditQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getLocalizationComplianceAuditById":
          getLocalizationComplianceAuditByIdStub,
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
      const cmd = new DbDeleteLocalizationcomplianceauditCommand({});
      expect(cmd.commandName).to.equal("dbDeleteLocalizationcomplianceaudit");
      expect(cmd.objectName).to.equal("localizationComplianceAudit");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.dbEvent).to.equal(
        "ks-localization-service-dbevent-localizationcomplianceaudit-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteLocalizationcomplianceauditCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteLocalizationcomplianceaudit", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getLocalizationComplianceAuditByIdStub.resolves(mockInstance);

      const input = {
        localizationComplianceAuditId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteLocalizationcomplianceaudit(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
