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
  UserLanguagePreferenceQueryCacheInvalidator,
} = require("./query-cache-classes");
const { UserLanguagePreferenceEntityCache } = require("./entity-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getUserLanguagePreferenceById = require("./utils/getUserLanguagePreferenceById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateUserlanguagepreferenceCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, UserLanguagePreference, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateUserlanguagepreference";
    this.nullResult = false;
    this.objectName = "userLanguagePreference";
    this.serviceLabel = "ks-localization-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "ks-localization-service-dbevent-userlanguagepreference-updated";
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
      new UserLanguagePreferenceQueryCacheInvalidator();
  }

  createEntityCacher() {
    super.createEntityCacher();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "userLanguagePreference",
      this.session,
      this.requestId,
    );
    const dbData = await getUserLanguagePreferenceById(this.dbData.id);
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

const dbUpdateUserlanguagepreference = async (input) => {
  input.id = input.userLanguagePreferenceId;
  const dbUpdateCommand = new DbUpdateUserlanguagepreferenceCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateUserlanguagepreference;
