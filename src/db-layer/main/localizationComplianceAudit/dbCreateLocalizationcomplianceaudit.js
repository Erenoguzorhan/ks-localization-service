const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { LocalizationComplianceAudit } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  LocalizationComplianceAuditQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getLocalizationComplianceAuditById = require("./utils/getLocalizationComplianceAuditById");

class DbCreateLocalizationcomplianceauditCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateLocalizationcomplianceaudit";
    this.objectName = "localizationComplianceAudit";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent =
      "ks-localization-service-dbevent-localizationcomplianceaudit-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator =
      new LocalizationComplianceAuditQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "localizationComplianceAudit",
      this.session,
      this.requestId,
    );
    const dbData = await getLocalizationComplianceAuditById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let localizationComplianceAudit = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      if (!updated && this.dataClause.id && !exists) {
        localizationComplianceAudit =
          localizationComplianceAudit ||
          (await LocalizationComplianceAudit.findByPk(this.dataClause.id));
        if (localizationComplianceAudit) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await localizationComplianceAudit.update(this.dataClause);
          updated = true;
        }
      }
    } catch (error) {
      const eDetail = {
        whereClause: this.normalizeSequalizeOps(whereClause),
        dataClause: this.dataClause,
        errorStack: error.stack,
        checkoutResult: this.input.checkoutResult,
      };
      throw new HttpServerError(
        "Error in checking unique index when creating LocalizationComplianceAudit",
        eDetail,
      );
    }

    if (!updated && !exists) {
      localizationComplianceAudit = await LocalizationComplianceAudit.create(
        this.dataClause,
      );
    }

    this.dbData = localizationComplianceAudit.getData();
    this.input.localizationComplianceAudit = this.dbData;
    await this.create_childs();
  }
}

const dbCreateLocalizationcomplianceaudit = async (input) => {
  const dbCreateCommand = new DbCreateLocalizationcomplianceauditCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateLocalizationcomplianceaudit;
