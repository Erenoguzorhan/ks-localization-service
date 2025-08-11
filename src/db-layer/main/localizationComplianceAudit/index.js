const utils = require("./utils");

module.exports = {
  dbGetLocalizationcomplianceaudit: require("./dbGetLocalizationcomplianceaudit"),
  dbCreateLocalizationcomplianceaudit: require("./dbCreateLocalizationcomplianceaudit"),
  dbUpdateLocalizationcomplianceaudit: require("./dbUpdateLocalizationcomplianceaudit"),
  dbDeleteLocalizationcomplianceaudit: require("./dbDeleteLocalizationcomplianceaudit"),
  dbListLocalizationcomplianceaudits: require("./dbListLocalizationcomplianceaudits"),
  createLocalizationComplianceAudit: utils.createLocalizationComplianceAudit,
  getIdListOfLocalizationComplianceAuditByField:
    utils.getIdListOfLocalizationComplianceAuditByField,
  getLocalizationComplianceAuditById: utils.getLocalizationComplianceAuditById,
  getLocalizationComplianceAuditAggById:
    utils.getLocalizationComplianceAuditAggById,
  getLocalizationComplianceAuditListByQuery:
    utils.getLocalizationComplianceAuditListByQuery,
  getLocalizationComplianceAuditStatsByQuery:
    utils.getLocalizationComplianceAuditStatsByQuery,
  getLocalizationComplianceAuditByQuery:
    utils.getLocalizationComplianceAuditByQuery,
  updateLocalizationComplianceAuditById:
    utils.updateLocalizationComplianceAuditById,
  updateLocalizationComplianceAuditByIdList:
    utils.updateLocalizationComplianceAuditByIdList,
  updateLocalizationComplianceAuditByQuery:
    utils.updateLocalizationComplianceAuditByQuery,
  deleteLocalizationComplianceAuditById:
    utils.deleteLocalizationComplianceAuditById,
  deleteLocalizationComplianceAuditByQuery:
    utils.deleteLocalizationComplianceAuditByQuery,
};
