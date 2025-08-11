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
  ActiveLanguageQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getActiveLanguageById = require("./utils/getActiveLanguageById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateActivelanguageCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, ActiveLanguage, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateActivelanguage";
    this.nullResult = false;
    this.objectName = "activeLanguage";
    this.serviceLabel = "ks-localization-service";
    this.joinedCriteria = false;
    this.dbEvent = "ks-localization-service-dbevent-activelanguage-updated";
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
    this.queryCacheInvalidator = new ActiveLanguageQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "activeLanguage",
      this.session,
      this.requestId,
    );
    const dbData = await getActiveLanguageById(this.dbData.id);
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

const dbUpdateActivelanguage = async (input) => {
  input.id = input.activeLanguageId;
  const dbUpdateCommand = new DbUpdateActivelanguageCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateActivelanguage;
