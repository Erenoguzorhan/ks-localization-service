const { UpdateUserLanguagePreferenceManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class UpdateUserLanguagePreferenceRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "updateUserLanguagePreference",
      "updateuserlanguagepreference",
      req,
      res,
    );
    this.dataName = "userLanguagePreference";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateUserLanguagePreferenceManager(this._req, "rest");
  }
}

const updateUserLanguagePreference = async (req, res, next) => {
  const updateUserLanguagePreferenceRestController =
    new UpdateUserLanguagePreferenceRestController(req, res);
  try {
    await updateUserLanguagePreferenceRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateUserLanguagePreference;
