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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  UserLanguagePreferenceQueryCacheInvalidator,
} = require("./query-cache-classes");
const { UserLanguagePreferenceEntityCache } = require("./entity-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getUserLanguagePreferenceById = require("./utils/getUserLanguagePreferenceById");

class DbCreateUserlanguagepreferenceCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateUserlanguagepreference";
    this.objectName = "userLanguagePreference";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent =
      "ks-localization-service-dbevent-userlanguagepreference-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let userLanguagePreference = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
      };

      userLanguagePreference =
        userLanguagePreference ||
        (await UserLanguagePreference.findOne({ where: whereClause }));

      if (userLanguagePreference) {
        delete this.dataClause.id;
        this.dataClause.isActive = true;
        if (!updated) await userLanguagePreference.update(this.dataClause);
        updated = true;
      }

      if (!updated && this.dataClause.id && !exists) {
        userLanguagePreference =
          userLanguagePreference ||
          (await UserLanguagePreference.findByPk(this.dataClause.id));
        if (userLanguagePreference) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await userLanguagePreference.update(this.dataClause);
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
        "Error in checking unique index when creating UserLanguagePreference",
        eDetail,
      );
    }

    if (!updated && !exists) {
      userLanguagePreference = await UserLanguagePreference.create(
        this.dataClause,
      );
    }

    this.dbData = userLanguagePreference.getData();
    this.input.userLanguagePreference = this.dbData;
    await this.create_childs();
  }
}

const dbCreateUserlanguagepreference = async (input) => {
  const dbCreateCommand = new DbCreateUserlanguagepreferenceCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateUserlanguagepreference;
