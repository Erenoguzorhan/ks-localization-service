module.exports = {
  // main Database Crud Object Routes Manager Layer Classes
  // UserLanguagePreference Db Object
  GetUserLanguagePreferenceManager: require("./userLanguagePreference/get-userlanguagepreference"),
  CreateUserLanguagePreferenceManager: require("./userLanguagePreference/create-userlanguagepreference"),
  UpdateUserLanguagePreferenceManager: require("./userLanguagePreference/update-userlanguagepreference"),
  DeleteUserLanguagePreferenceManager: require("./userLanguagePreference/delete-userlanguagepreference"),
  ListUserLanguagePreferencesManager: require("./userLanguagePreference/list-userlanguagepreferences"),
  // ActiveLanguage Db Object
  GetActiveLanguageManager: require("./activeLanguage/get-activelanguage"),
  CreateActiveLanguageManager: require("./activeLanguage/create-activelanguage"),
  UpdateActiveLanguageManager: require("./activeLanguage/update-activelanguage"),
  DeleteActiveLanguageManager: require("./activeLanguage/delete-activelanguage"),
  ListActiveLanguagesManager: require("./activeLanguage/list-activelanguages"),
  // LocalizationComplianceAudit Db Object
  GetLocalizationComplianceAuditManager: require("./localizationComplianceAudit/get-localizationcomplianceaudit"),
  CreateLocalizationComplianceAuditManager: require("./localizationComplianceAudit/create-localizationcomplianceaudit"),
  UpdateLocalizationComplianceAuditManager: require("./localizationComplianceAudit/update-localizationcomplianceaudit"),
  DeleteLocalizationComplianceAuditManager: require("./localizationComplianceAudit/delete-localizationcomplianceaudit"),
  ListLocalizationComplianceAuditsManager: require("./localizationComplianceAudit/list-localizationcomplianceaudits"),
};
