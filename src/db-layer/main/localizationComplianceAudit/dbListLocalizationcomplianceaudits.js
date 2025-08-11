const { DBGetListSequelizeCommand } = require("dbCommand");
const { sequelize, hexaLogger } = require("common");
const { Op } = require("sequelize");
const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");

class DbListLocalizationcomplianceauditsCommand extends DBGetListSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbListLocalizationcomplianceaudits";
    this.emptyResult = true;
    this.objectName = "localizationComplianceAudits";
    this.serviceLabel = "ks-localization-service";
    this.input.pagination = null;
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  // should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    for (const localizationComplianceAudit of this.dbData.items) {
      // tarnspose dbData item
    }
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }

  async getCqrsJoins(item) {
    if (LocalizationComplianceAudit.getCqrsJoins) {
      await LocalizationComplianceAudit.getCqrsJoins(item);
    }
  }

  async executeQuery() {
    const input = this.input;
    let options = { where: this.whereClause };
    if (input.sortBy) options.order = input.sortBy ?? [["id", "ASC"]];

    options.include = this.buildIncludes();
    if (options.include && options.include.length == 0) options.include = null;

    if (!input.getJoins) {
      options.include = null;
    }

    let localizationComplianceAudits = null;

    const selectList = this.getSelectList();
    if (selectList && selectList.length) {
      options.attributes = selectList;
    }

    localizationComplianceAudits =
      await LocalizationComplianceAudit.findAll(options);

    return localizationComplianceAudits;
  }
}

const dbListLocalizationcomplianceaudits = (input) => {
  const dbGetListCommand = new DbListLocalizationcomplianceauditsCommand(input);
  return dbGetListCommand.execute();
};

module.exports = dbListLocalizationcomplianceaudits;
