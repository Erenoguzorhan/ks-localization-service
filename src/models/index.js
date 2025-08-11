const { DataTypes } = require("sequelize");
const { getEnumValue } = require("serviceCommon");
const { ElasticIndexer } = require("serviceCommon");
const updateElasticIndexMappings = require("./elastic-index");
const { hexaLogger } = require("common");

const UserLanguagePreference = require("./userLanguagePreference");
const ActiveLanguage = require("./activeLanguage");
const LocalizationComplianceAudit = require("./localizationComplianceAudit");

UserLanguagePreference.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const sourceOptions = ["user", "admin", "auto"];
  const dataTypesourceUserLanguagePreference = typeof data.source;
  const enumIndexsourceUserLanguagePreference =
    dataTypesourceUserLanguagePreference === "string"
      ? sourceOptions.indexOf(data.source)
      : data.source;
  data.source_idx = enumIndexsourceUserLanguagePreference;
  data.source =
    enumIndexsourceUserLanguagePreference > -1
      ? sourceOptions[enumIndexsourceUserLanguagePreference]
      : undefined;

  return data;
};

ActiveLanguage.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  return data;
};

LocalizationComplianceAudit.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const statusOptions = ["pass", "fail", "incomplete"];
  const dataTypestatusLocalizationComplianceAudit = typeof data.status;
  const enumIndexstatusLocalizationComplianceAudit =
    dataTypestatusLocalizationComplianceAudit === "string"
      ? statusOptions.indexOf(data.status)
      : data.status;
  data.status_idx = enumIndexstatusLocalizationComplianceAudit;
  data.status =
    enumIndexstatusLocalizationComplianceAudit > -1
      ? statusOptions[enumIndexstatusLocalizationComplianceAudit]
      : undefined;

  return data;
};

module.exports = {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
  updateElasticIndexMappings,
};
