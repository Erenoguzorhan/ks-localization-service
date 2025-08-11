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

const {
  LocalizationComplianceAuditQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteLocalizationcomplianceauditCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, LocalizationComplianceAudit, instanceMode);
    this.commandName = "dbDeleteLocalizationcomplianceaudit";
    this.nullResult = false;
    this.objectName = "localizationComplianceAudit";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent =
      "ks-localization-service-dbevent-localizationcomplianceaudit-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteLocalizationcomplianceaudit = async (input) => {
  input.id = input.localizationComplianceAuditId;
  const dbDeleteCommand = new DbDeleteLocalizationcomplianceauditCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteLocalizationcomplianceaudit;
