const { CreateUserLanguagePreferenceManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class CreateUserLanguagePreferenceRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "createUserLanguagePreference",
      "createuserlanguagepreference",
      req,
      res,
    );
    this.dataName = "userLanguagePreference";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateUserLanguagePreferenceManager(this._req, "rest");
  }
}

const createUserLanguagePreference = async (req, res, next) => {
  const createUserLanguagePreferenceRestController =
    new CreateUserLanguagePreferenceRestController(req, res);
  try {
    await createUserLanguagePreferenceRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createUserLanguagePreference;
