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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  ActiveLanguageQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getActiveLanguageById = require("./utils/getActiveLanguageById");

class DbCreateActivelanguageCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateActivelanguage";
    this.objectName = "activeLanguage";
    this.serviceLabel = "ks-localization-service";
    this.dbEvent = "ks-localization-service-dbevent-activelanguage-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let activeLanguage = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      if (!updated && this.dataClause.id && !exists) {
        activeLanguage =
          activeLanguage || (await ActiveLanguage.findByPk(this.dataClause.id));
        if (activeLanguage) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await activeLanguage.update(this.dataClause);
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
        "Error in checking unique index when creating ActiveLanguage",
        eDetail,
      );
    }

    if (!updated && !exists) {
      activeLanguage = await ActiveLanguage.create(this.dataClause);
    }

    this.dbData = activeLanguage.getData();
    this.input.activeLanguage = this.dbData;
    await this.create_childs();
  }
}

const dbCreateActivelanguage = async (input) => {
  const dbCreateCommand = new DbCreateActivelanguageCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateActivelanguage;
