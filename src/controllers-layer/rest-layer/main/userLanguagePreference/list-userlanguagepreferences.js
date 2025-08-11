const { ListUserLanguagePreferencesManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class ListUserLanguagePreferencesRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "listUserLanguagePreferences",
      "listuserlanguagepreferences",
      req,
      res,
    );
    this.dataName = "userLanguagePreferences";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListUserLanguagePreferencesManager(this._req, "rest");
  }
}

const listUserLanguagePreferences = async (req, res, next) => {
  const listUserLanguagePreferencesRestController =
    new ListUserLanguagePreferencesRestController(req, res);
  try {
    await listUserLanguagePreferencesRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listUserLanguagePreferences;
