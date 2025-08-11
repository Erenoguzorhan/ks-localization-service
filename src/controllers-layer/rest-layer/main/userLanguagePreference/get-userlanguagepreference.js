const { GetUserLanguagePreferenceManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class GetUserLanguagePreferenceRestController extends LocalizationRestController {
  constructor(req, res) {
    super("getUserLanguagePreference", "getuserlanguagepreference", req, res);
    this.dataName = "userLanguagePreference";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetUserLanguagePreferenceManager(this._req, "rest");
  }
}

const getUserLanguagePreference = async (req, res, next) => {
  const getUserLanguagePreferenceRestController =
    new GetUserLanguagePreferenceRestController(req, res);
  try {
    await getUserLanguagePreferenceRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getUserLanguagePreference;
