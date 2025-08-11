const utils = require("./utils");

module.exports = {
  dbGetActivelanguage: require("./dbGetActivelanguage"),
  dbCreateActivelanguage: require("./dbCreateActivelanguage"),
  dbUpdateActivelanguage: require("./dbUpdateActivelanguage"),
  dbDeleteActivelanguage: require("./dbDeleteActivelanguage"),
  dbListActivelanguages: require("./dbListActivelanguages"),
  createActiveLanguage: utils.createActiveLanguage,
  getIdListOfActiveLanguageByField: utils.getIdListOfActiveLanguageByField,
  getActiveLanguageById: utils.getActiveLanguageById,
  getActiveLanguageAggById: utils.getActiveLanguageAggById,
  getActiveLanguageListByQuery: utils.getActiveLanguageListByQuery,
  getActiveLanguageStatsByQuery: utils.getActiveLanguageStatsByQuery,
  getActiveLanguageByQuery: utils.getActiveLanguageByQuery,
  updateActiveLanguageById: utils.updateActiveLanguageById,
  updateActiveLanguageByIdList: utils.updateActiveLanguageByIdList,
  updateActiveLanguageByQuery: utils.updateActiveLanguageByQuery,
  deleteActiveLanguageById: utils.deleteActiveLanguageById,
  deleteActiveLanguageByQuery: utils.deleteActiveLanguageByQuery,
};
