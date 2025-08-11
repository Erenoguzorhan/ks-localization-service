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

class DbGetLocalizationcomplianceauditCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, LocalizationComplianceAudit);
    this.commandName = "dbGetLocalizationcomplianceaudit";
    this.nullResult = false;
    this.objectName = "localizationComplianceAudit";
    this.serviceLabel = "ks-localization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (LocalizationComplianceAudit.getCqrsJoins)
      await LocalizationComplianceAudit.getCqrsJoins(data);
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

const dbGetLocalizationcomplianceaudit = (input) => {
  input.id = input.localizationComplianceAuditId;
  const dbGetCommand = new DbGetLocalizationcomplianceauditCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetLocalizationcomplianceaudit;
