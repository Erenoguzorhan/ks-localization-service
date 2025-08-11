const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");
const { Op } = require("sequelize");
const { sequelize } = require("common");

const { DBUpdateSequelizeCommand } = require("dbCommand");

const {
  LocalizationComplianceAuditQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getLocalizationComplianceAuditById = require("./utils/getLocalizationComplianceAuditById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateLocalizationcomplianceauditCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, LocalizationComplianceAudit, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateLocalizationcomplianceaudit";
    this.nullResult = false;
    this.objectName = "localizationComplianceAudit";
    this.serviceLabel = "ks-localization-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "ks-localization-service-dbevent-localizationcomplianceaudit-updated";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async transposeResult() {
    // transpose dbData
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

  // ask about this should i rename the whereClause to dataClause???

  async setCalculatedFieldsAfterInstance(data) {
    const input = this.input;
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbUpdateLocalizationcomplianceaudit = async (input) => {
  input.id = input.localizationComplianceAuditId;
  const dbUpdateCommand = new DbUpdateLocalizationcomplianceauditCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateLocalizationcomplianceaudit;
