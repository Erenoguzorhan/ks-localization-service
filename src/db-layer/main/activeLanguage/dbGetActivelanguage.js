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

class DbGetActivelanguageCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, ActiveLanguage);
    this.commandName = "dbGetActivelanguage";
    this.nullResult = false;
    this.objectName = "activeLanguage";
    this.serviceLabel = "ks-localization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (ActiveLanguage.getCqrsJoins) await ActiveLanguage.getCqrsJoins(data);
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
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

const dbGetActivelanguage = (input) => {
  input.id = input.activeLanguageId;
  const dbGetCommand = new DbGetActivelanguageCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetActivelanguage;
