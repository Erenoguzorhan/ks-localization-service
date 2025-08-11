const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { ActiveLanguage } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  ActiveLanguageQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteActivelanguageCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, ActiveLanguage, instanceMode);
    this.commandName = "dbDeleteActivelanguage";
    this.nullResult = false;
    this.objectName = "activeLanguage";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent = "ks-localization-service-dbevent-activelanguage-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteActivelanguage = async (input) => {
  input.id = input.activeLanguageId;
  const dbDeleteCommand = new DbDeleteActivelanguageCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteActivelanguage;
