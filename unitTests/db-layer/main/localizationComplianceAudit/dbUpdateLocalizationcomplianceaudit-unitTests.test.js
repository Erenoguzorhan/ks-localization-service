const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbUpdateLocalizationcomplianceauditCommand is exported from main code

describe("DbUpdateLocalizationcomplianceauditCommand", () => {
  let DbUpdateLocalizationcomplianceauditCommand,
    dbUpdateLocalizationcomplianceaudit;
  let sandbox,
    getLocalizationComplianceAuditByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getLocalizationComplianceAuditByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated localizationComplianceAudit" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: input.id || 99 };
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({
      DbUpdateLocalizationcomplianceauditCommand,
      dbUpdateLocalizationcomplianceaudit,
    } = proxyquire(
      "../../../../src/db-layer/main/localizationComplianceAudit/dbUpdateLocalizationcomplianceaudit",
      {
        "./utils/getLocalizationComplianceAuditById":
          getLocalizationComplianceAuditByIdStub,
        "./query-cache-classes": {
          LocalizationComplianceAuditQueryCacheInvalidator: sandbox.stub(),
        },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        dbCommand: {
          DBUpdateSequelizeCommand: BaseCommandStub,
        },
        common: {
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        models: {
          User: {},
        },
      },
    ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbUpdateLocalizationcomplianceauditCommand({
        LocalizationComplianceAuditId: 1,
      });
      expect(cmd.commandName).to.equal("dbUpdateLocalizationcomplianceaudit");
      expect(cmd.objectName).to.equal("localizationComplianceAudit");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbUpdateLocalizationcomplianceauditCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getLocalizationComplianceAuditByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated localizationComplianceAudit",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbUpdateLocalizationcomplianceauditCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbUpdateLocalizationcomplianceauditCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbUpdateLocalizationcomplianceaudit", () => {
    it("should execute update successfully", async () => {
      const result = await dbUpdateLocalizationcomplianceaudit({
        localizationComplianceAuditId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
