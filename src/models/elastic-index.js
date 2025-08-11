const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const userLanguagePreferenceMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  lang: { type: "keyword", index: true },
  source: { type: "keyword", index: true },
  source_: { type: "keyword" },
  lastChangedAt: { type: "date", index: true },
  note: { type: "keyword", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const activeLanguageMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  lang: { type: "keyword", index: true },
  displayLabel: { type: "keyword", index: true },
  isDefault: { type: "boolean", null_value: false },
  enabled: { type: "boolean", null_value: false },
  note: { type: "keyword", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const localizationComplianceAuditMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  checkDate: { type: "date", index: true },
  status: { type: "keyword", index: true },
  status_: { type: "keyword" },
  missingKeys: { type: "keyword", index: false },
  note: { type: "keyword", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping(
      "userLanguagePreference",
      userLanguagePreferenceMapping,
    );
    await new ElasticIndexer("userLanguagePreference").updateMapping(
      userLanguagePreferenceMapping,
    );
    ElasticIndexer.addMapping("activeLanguage", activeLanguageMapping);
    await new ElasticIndexer("activeLanguage").updateMapping(
      activeLanguageMapping,
    );
    ElasticIndexer.addMapping(
      "localizationComplianceAudit",
      localizationComplianceAuditMapping,
    );
    await new ElasticIndexer("localizationComplianceAudit").updateMapping(
      localizationComplianceAuditMapping,
    );
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
