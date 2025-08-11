const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { UserLanguagePreference } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  UserLanguagePreferenceQueryCacheInvalidator,
} = require("./query-cache-classes");
const { UserLanguagePreferenceEntityCache } = require("./entity-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteUserlanguagepreferenceCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, UserLanguagePreference, instanceMode);
    this.commandName = "dbDeleteUserlanguagepreference";
    this.nullResult = false;
    this.objectName = "userLanguagePreference";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent =
      "ks-localization-service-dbevent-userlanguagepreference-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteUserlanguagepreference = async (input) => {
  input.id = input.userLanguagePreferenceId;
  const dbDeleteCommand = new DbDeleteUserlanguagepreferenceCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteUserlanguagepreference;
