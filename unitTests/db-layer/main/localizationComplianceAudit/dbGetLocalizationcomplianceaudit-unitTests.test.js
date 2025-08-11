const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetLocalizationcomplianceauditCommand is exported from main code

describe("DbGetLocalizationcomplianceauditCommand", () => {
  let DbGetLocalizationcomplianceauditCommand, dbGetLocalizationcomplianceaudit;
  let sandbox, LocalizationComplianceAuditStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    LocalizationComplianceAuditStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.localizationComplianceAuditId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({
      DbGetLocalizationcomplianceauditCommand,
      dbGetLocalizationcomplianceaudit,
    } = proxyquire(
      "../../../../src/db-layer/main/localizationComplianceAudit/dbGetLocalizationcomplianceaudit",
      {
        models: {
          LocalizationComplianceAudit: LocalizationComplianceAuditStub,
        },
        dbCommand: {
          DBGetSequelizeCommand: BaseCommandStub,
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
    it("should set command metadata correctly", () => {
      const cmd = new DbGetLocalizationcomplianceauditCommand({});
      expect(cmd.commandName).to.equal("dbGetLocalizationcomplianceaudit");
      expect(cmd.objectName).to.equal("localizationComplianceAudit");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call LocalizationComplianceAudit.getCqrsJoins if exists", async () => {
      const cmd = new DbGetLocalizationcomplianceauditCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(LocalizationComplianceAuditStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete LocalizationComplianceAuditStub.getCqrsJoins;
      const cmd = new DbGetLocalizationcomplianceauditCommand({});
      let errorThrown = false;
      try {
        await cmd.getCqrsJoins({});
      } catch (err) {
        errorThrown = true;
      }

      expect(errorThrown).to.be.false;
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbGetLocalizationcomplianceauditCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetLocalizationcomplianceauditCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetLocalizationcomplianceaudit", () => {
    it("should execute dbGetLocalizationcomplianceaudit and return localizationComplianceAudit data", async () => {
      const result = await dbGetLocalizationcomplianceaudit({
        localizationComplianceAuditId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
