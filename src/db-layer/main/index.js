const userLanguagePreferenceFunctions = require("./userLanguagePreference");
const activeLanguageFunctions = require("./activeLanguage");
const localizationComplianceAuditFunctions = require("./localizationComplianceAudit");

module.exports = {
  // main Database
  // UserLanguagePreference Db Object
  dbGetUserlanguagepreference:
    userLanguagePreferenceFunctions.dbGetUserlanguagepreference,
  dbCreateUserlanguagepreference:
    userLanguagePreferenceFunctions.dbCreateUserlanguagepreference,
  dbUpdateUserlanguagepreference:
    userLanguagePreferenceFunctions.dbUpdateUserlanguagepreference,
  dbDeleteUserlanguagepreference:
    userLanguagePreferenceFunctions.dbDeleteUserlanguagepreference,
  dbListUserlanguagepreferences:
    userLanguagePreferenceFunctions.dbListUserlanguagepreferences,
  createUserLanguagePreference:
    userLanguagePreferenceFunctions.createUserLanguagePreference,
  getIdListOfUserLanguagePreferenceByField:
    userLanguagePreferenceFunctions.getIdListOfUserLanguagePreferenceByField,
  getUserLanguagePreferenceById:
    userLanguagePreferenceFunctions.getUserLanguagePreferenceById,
  getUserLanguagePreferenceAggById:
    userLanguagePreferenceFunctions.getUserLanguagePreferenceAggById,
  getUserLanguagePreferenceListByQuery:
    userLanguagePreferenceFunctions.getUserLanguagePreferenceListByQuery,
  getUserLanguagePreferenceStatsByQuery:
    userLanguagePreferenceFunctions.getUserLanguagePreferenceStatsByQuery,
  getUserLanguagePreferenceByQuery:
    userLanguagePreferenceFunctions.getUserLanguagePreferenceByQuery,
  updateUserLanguagePreferenceById:
    userLanguagePreferenceFunctions.updateUserLanguagePreferenceById,
  updateUserLanguagePreferenceByIdList:
    userLanguagePreferenceFunctions.updateUserLanguagePreferenceByIdList,
  updateUserLanguagePreferenceByQuery:
    userLanguagePreferenceFunctions.updateUserLanguagePreferenceByQuery,
  deleteUserLanguagePreferenceById:
    userLanguagePreferenceFunctions.deleteUserLanguagePreferenceById,
  deleteUserLanguagePreferenceByQuery:
    userLanguagePreferenceFunctions.deleteUserLanguagePreferenceByQuery,
  // ActiveLanguage Db Object
  dbGetActivelanguage: activeLanguageFunctions.dbGetActivelanguage,
  dbCreateActivelanguage: activeLanguageFunctions.dbCreateActivelanguage,
  dbUpdateActivelanguage: activeLanguageFunctions.dbUpdateActivelanguage,
  dbDeleteActivelanguage: activeLanguageFunctions.dbDeleteActivelanguage,
  dbListActivelanguages: activeLanguageFunctions.dbListActivelanguages,
  createActiveLanguage: activeLanguageFunctions.createActiveLanguage,
  getIdListOfActiveLanguageByField:
    activeLanguageFunctions.getIdListOfActiveLanguageByField,
  getActiveLanguageById: activeLanguageFunctions.getActiveLanguageById,
  getActiveLanguageAggById: activeLanguageFunctions.getActiveLanguageAggById,
  getActiveLanguageListByQuery:
    activeLanguageFunctions.getActiveLanguageListByQuery,
  getActiveLanguageStatsByQuery:
    activeLanguageFunctions.getActiveLanguageStatsByQuery,
  getActiveLanguageByQuery: activeLanguageFunctions.getActiveLanguageByQuery,
  updateActiveLanguageById: activeLanguageFunctions.updateActiveLanguageById,
  updateActiveLanguageByIdList:
    activeLanguageFunctions.updateActiveLanguageByIdList,
  updateActiveLanguageByQuery:
    activeLanguageFunctions.updateActiveLanguageByQuery,
  deleteActiveLanguageById: activeLanguageFunctions.deleteActiveLanguageById,
  deleteActiveLanguageByQuery:
    activeLanguageFunctions.deleteActiveLanguageByQuery,
  // LocalizationComplianceAudit Db Object
  dbGetLocalizationcomplianceaudit:
    localizationComplianceAuditFunctions.dbGetLocalizationcomplianceaudit,
  dbCreateLocalizationcomplianceaudit:
    localizationComplianceAuditFunctions.dbCreateLocalizationcomplianceaudit,
  dbUpdateLocalizationcomplianceaudit:
    localizationComplianceAuditFunctions.dbUpdateLocalizationcomplianceaudit,
  dbDeleteLocalizationcomplianceaudit:
    localizationComplianceAuditFunctions.dbDeleteLocalizationcomplianceaudit,
  dbListLocalizationcomplianceaudits:
    localizationComplianceAuditFunctions.dbListLocalizationcomplianceaudits,
  createLocalizationComplianceAudit:
    localizationComplianceAuditFunctions.createLocalizationComplianceAudit,
  getIdListOfLocalizationComplianceAuditByField:
    localizationComplianceAuditFunctions.getIdListOfLocalizationComplianceAuditByField,
  getLocalizationComplianceAuditById:
    localizationComplianceAuditFunctions.getLocalizationComplianceAuditById,
  getLocalizationComplianceAuditAggById:
    localizationComplianceAuditFunctions.getLocalizationComplianceAuditAggById,
  getLocalizationComplianceAuditListByQuery:
    localizationComplianceAuditFunctions.getLocalizationComplianceAuditListByQuery,
  getLocalizationComplianceAuditStatsByQuery:
    localizationComplianceAuditFunctions.getLocalizationComplianceAuditStatsByQuery,
  getLocalizationComplianceAuditByQuery:
    localizationComplianceAuditFunctions.getLocalizationComplianceAuditByQuery,
  updateLocalizationComplianceAuditById:
    localizationComplianceAuditFunctions.updateLocalizationComplianceAuditById,
  updateLocalizationComplianceAuditByIdList:
    localizationComplianceAuditFunctions.updateLocalizationComplianceAuditByIdList,
  updateLocalizationComplianceAuditByQuery:
    localizationComplianceAuditFunctions.updateLocalizationComplianceAuditByQuery,
  deleteLocalizationComplianceAuditById:
    localizationComplianceAuditFunctions.deleteLocalizationComplianceAuditById,
  deleteLocalizationComplianceAuditByQuery:
    localizationComplianceAuditFunctions.deleteLocalizationComplianceAuditByQuery,
};
