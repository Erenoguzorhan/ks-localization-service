const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbUpdateUserlanguagepreferenceCommand is exported from main code

describe("DbUpdateUserlanguagepreferenceCommand", () => {
  let DbUpdateUserlanguagepreferenceCommand, dbUpdateUserlanguagepreference;
  let sandbox,
    getUserLanguagePreferenceByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getUserLanguagePreferenceByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated userLanguagePreference" });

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

    ({ DbUpdateUserlanguagepreferenceCommand, dbUpdateUserlanguagepreference } =
      proxyquire(
        "../../../../src/db-layer/main/userLanguagePreference/dbUpdateUserlanguagepreference",
        {
          "./utils/getUserLanguagePreferenceById":
            getUserLanguagePreferenceByIdStub,
          "./query-cache-classes": {
            UserLanguagePreferenceQueryCacheInvalidator: sandbox.stub(),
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
      const cmd = new DbUpdateUserlanguagepreferenceCommand({
        UserLanguagePreferenceId: 1,
      });
      expect(cmd.commandName).to.equal("dbUpdateUserlanguagepreference");
      expect(cmd.objectName).to.equal("userLanguagePreference");
      expect(cmd.serviceLabel).to.equal("ks-localization-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbUpdateUserlanguagepreferenceCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getUserLanguagePreferenceByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated userLanguagePreference",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbUpdateUserlanguagepreferenceCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbUpdateUserlanguagepreferenceCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbUpdateUserlanguagepreference", () => {
    it("should execute update successfully", async () => {
      const result = await dbUpdateUserlanguagepreference({
        userLanguagePreferenceId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
