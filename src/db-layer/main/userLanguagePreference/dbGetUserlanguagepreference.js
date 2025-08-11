const { sequelize } = require("common");
const { Op } = require("sequelize");
const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");

const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");

const { DBGetSequelizeCommand } = require("dbCommand");

const { UserLanguagePreferenceEntityCache } = require("./entity-cache-classes");

class DbGetUserlanguagepreferenceCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, UserLanguagePreference);
    this.commandName = "dbGetUserlanguagepreference";
    this.nullResult = false;
    this.objectName = "userLanguagePreference";
    this.serviceLabel = "ks-localization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (UserLanguagePreference.getCqrsJoins)
      await UserLanguagePreference.getCqrsJoins(data);
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
  }

  createEntityCacher() {
    super.createEntityCacher();
    this.entityCacher = new UserLanguagePreferenceEntityCache();
    this.entityCacher.defaultId = this.input.userLanguagePreferenceId;
  }

  async transposeResult() {
    // transpose dbData
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbGetUserlanguagepreference = (input) => {
  input.id = input.userLanguagePreferenceId;
  const dbGetCommand = new DbGetUserlanguagepreferenceCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetUserlanguagepreference;
