const utils = require("./utils");

module.exports = {
  dbGetUserlanguagepreference: require("./dbGetUserlanguagepreference"),
  dbCreateUserlanguagepreference: require("./dbCreateUserlanguagepreference"),
  dbUpdateUserlanguagepreference: require("./dbUpdateUserlanguagepreference"),
  dbDeleteUserlanguagepreference: require("./dbDeleteUserlanguagepreference"),
  dbListUserlanguagepreferences: require("./dbListUserlanguagepreferences"),
  createUserLanguagePreference: utils.createUserLanguagePreference,
  getIdListOfUserLanguagePreferenceByField:
    utils.getIdListOfUserLanguagePreferenceByField,
  getUserLanguagePreferenceById: utils.getUserLanguagePreferenceById,
  getUserLanguagePreferenceAggById: utils.getUserLanguagePreferenceAggById,
  getUserLanguagePreferenceListByQuery:
    utils.getUserLanguagePreferenceListByQuery,
  getUserLanguagePreferenceStatsByQuery:
    utils.getUserLanguagePreferenceStatsByQuery,
  getUserLanguagePreferenceByQuery: utils.getUserLanguagePreferenceByQuery,
  updateUserLanguagePreferenceById: utils.updateUserLanguagePreferenceById,
  updateUserLanguagePreferenceByIdList:
    utils.updateUserLanguagePreferenceByIdList,
  updateUserLanguagePreferenceByQuery:
    utils.updateUserLanguagePreferenceByQuery,
  deleteUserLanguagePreferenceById: utils.deleteUserLanguagePreferenceById,
  deleteUserLanguagePreferenceByQuery:
    utils.deleteUserLanguagePreferenceByQuery,
};
