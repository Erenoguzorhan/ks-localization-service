module.exports = {
  LocalizationServiceManager: require("./service-manager/LocalizationServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // UserLanguagePreference Db Object
  GetUserLanguagePreferenceManager: require("./main/userLanguagePreference/get-userlanguagepreference"),
  CreateUserLanguagePreferenceManager: require("./main/userLanguagePreference/create-userlanguagepreference"),
  UpdateUserLanguagePreferenceManager: require("./main/userLanguagePreference/update-userlanguagepreference"),
  DeleteUserLanguagePreferenceManager: require("./main/userLanguagePreference/delete-userlanguagepreference"),
  ListUserLanguagePreferencesManager: require("./main/userLanguagePreference/list-userlanguagepreferences"),
  // ActiveLanguage Db Object
  GetActiveLanguageManager: require("./main/activeLanguage/get-activelanguage"),
  CreateActiveLanguageManager: require("./main/activeLanguage/create-activelanguage"),
  UpdateActiveLanguageManager: require("./main/activeLanguage/update-activelanguage"),
  DeleteActiveLanguageManager: require("./main/activeLanguage/delete-activelanguage"),
  ListActiveLanguagesManager: require("./main/activeLanguage/list-activelanguages"),
  // LocalizationComplianceAudit Db Object
  GetLocalizationComplianceAuditManager: require("./main/localizationComplianceAudit/get-localizationcomplianceaudit"),
  CreateLocalizationComplianceAuditManager: require("./main/localizationComplianceAudit/create-localizationcomplianceaudit"),
  UpdateLocalizationComplianceAuditManager: require("./main/localizationComplianceAudit/update-localizationcomplianceaudit"),
  DeleteLocalizationComplianceAuditManager: require("./main/localizationComplianceAudit/delete-localizationcomplianceaudit"),
  ListLocalizationComplianceAuditsManager: require("./main/localizationComplianceAudit/list-localizationcomplianceaudits"),
};
