const mainFunctions = require("./main");

module.exports = {
  // main Database
  // UserLanguagePreference Db Object
  dbGetUserlanguagepreference: mainFunctions.dbGetUserlanguagepreference,
  dbCreateUserlanguagepreference: mainFunctions.dbCreateUserlanguagepreference,
  dbUpdateUserlanguagepreference: mainFunctions.dbUpdateUserlanguagepreference,
  dbDeleteUserlanguagepreference: mainFunctions.dbDeleteUserlanguagepreference,
  dbListUserlanguagepreferences: mainFunctions.dbListUserlanguagepreferences,
  createUserLanguagePreference: mainFunctions.createUserLanguagePreference,
  getIdListOfUserLanguagePreferenceByField:
    mainFunctions.getIdListOfUserLanguagePreferenceByField,
  getUserLanguagePreferenceById: mainFunctions.getUserLanguagePreferenceById,
  getUserLanguagePreferenceAggById:
    mainFunctions.getUserLanguagePreferenceAggById,
  getUserLanguagePreferenceListByQuery:
    mainFunctions.getUserLanguagePreferenceListByQuery,
  getUserLanguagePreferenceStatsByQuery:
    mainFunctions.getUserLanguagePreferenceStatsByQuery,
  getUserLanguagePreferenceByQuery:
    mainFunctions.getUserLanguagePreferenceByQuery,
  updateUserLanguagePreferenceById:
    mainFunctions.updateUserLanguagePreferenceById,
  updateUserLanguagePreferenceByIdList:
    mainFunctions.updateUserLanguagePreferenceByIdList,
  updateUserLanguagePreferenceByQuery:
    mainFunctions.updateUserLanguagePreferenceByQuery,
  deleteUserLanguagePreferenceById:
    mainFunctions.deleteUserLanguagePreferenceById,
  deleteUserLanguagePreferenceByQuery:
    mainFunctions.deleteUserLanguagePreferenceByQuery,
  // ActiveLanguage Db Object
  dbGetActivelanguage: mainFunctions.dbGetActivelanguage,
  dbCreateActivelanguage: mainFunctions.dbCreateActivelanguage,
  dbUpdateActivelanguage: mainFunctions.dbUpdateActivelanguage,
  dbDeleteActivelanguage: mainFunctions.dbDeleteActivelanguage,
  dbListActivelanguages: mainFunctions.dbListActivelanguages,
  createActiveLanguage: mainFunctions.createActiveLanguage,
  getIdListOfActiveLanguageByField:
    mainFunctions.getIdListOfActiveLanguageByField,
  getActiveLanguageById: mainFunctions.getActiveLanguageById,
  getActiveLanguageAggById: mainFunctions.getActiveLanguageAggById,
  getActiveLanguageListByQuery: mainFunctions.getActiveLanguageListByQuery,
  getActiveLanguageStatsByQuery: mainFunctions.getActiveLanguageStatsByQuery,
  getActiveLanguageByQuery: mainFunctions.getActiveLanguageByQuery,
  updateActiveLanguageById: mainFunctions.updateActiveLanguageById,
  updateActiveLanguageByIdList: mainFunctions.updateActiveLanguageByIdList,
  updateActiveLanguageByQuery: mainFunctions.updateActiveLanguageByQuery,
  deleteActiveLanguageById: mainFunctions.deleteActiveLanguageById,
  deleteActiveLanguageByQuery: mainFunctions.deleteActiveLanguageByQuery,
  // LocalizationComplianceAudit Db Object
  dbGetLocalizationcomplianceaudit:
    mainFunctions.dbGetLocalizationcomplianceaudit,
  dbCreateLocalizationcomplianceaudit:
    mainFunctions.dbCreateLocalizationcomplianceaudit,
  dbUpdateLocalizationcomplianceaudit:
    mainFunctions.dbUpdateLocalizationcomplianceaudit,
  dbDeleteLocalizationcomplianceaudit:
    mainFunctions.dbDeleteLocalizationcomplianceaudit,
  dbListLocalizationcomplianceaudits:
    mainFunctions.dbListLocalizationcomplianceaudits,
  createLocalizationComplianceAudit:
    mainFunctions.createLocalizationComplianceAudit,
  getIdListOfLocalizationComplianceAuditByField:
    mainFunctions.getIdListOfLocalizationComplianceAuditByField,
  getLocalizationComplianceAuditById:
    mainFunctions.getLocalizationComplianceAuditById,
  getLocalizationComplianceAuditAggById:
    mainFunctions.getLocalizationComplianceAuditAggById,
  getLocalizationComplianceAuditListByQuery:
    mainFunctions.getLocalizationComplianceAuditListByQuery,
  getLocalizationComplianceAuditStatsByQuery:
    mainFunctions.getLocalizationComplianceAuditStatsByQuery,
  getLocalizationComplianceAuditByQuery:
    mainFunctions.getLocalizationComplianceAuditByQuery,
  updateLocalizationComplianceAuditById:
    mainFunctions.updateLocalizationComplianceAuditById,
  updateLocalizationComplianceAuditByIdList:
    mainFunctions.updateLocalizationComplianceAuditByIdList,
  updateLocalizationComplianceAuditByQuery:
    mainFunctions.updateLocalizationComplianceAuditByQuery,
  deleteLocalizationComplianceAuditById:
    mainFunctions.deleteLocalizationComplianceAuditById,
  deleteLocalizationComplianceAuditByQuery:
    mainFunctions.deleteLocalizationComplianceAuditByQuery,
};
