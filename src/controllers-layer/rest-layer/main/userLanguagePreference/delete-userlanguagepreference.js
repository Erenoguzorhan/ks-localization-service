const { DeleteUserLanguagePreferenceManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class DeleteUserLanguagePreferenceRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "deleteUserLanguagePreference",
      "deleteuserlanguagepreference",
      req,
      res,
    );
    this.dataName = "userLanguagePreference";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteUserLanguagePreferenceManager(this._req, "rest");
  }
}

const deleteUserLanguagePreference = async (req, res, next) => {
  const deleteUserLanguagePreferenceRestController =
    new DeleteUserLanguagePreferenceRestController(req, res);
  try {
    await deleteUserLanguagePreferenceRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteUserLanguagePreference;
