const { UpdateActiveLanguageManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class UpdateActiveLanguageRestController extends LocalizationRestController {
  constructor(req, res) {
    super("updateActiveLanguage", "updateactivelanguage", req, res);
    this.dataName = "activeLanguage";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateActiveLanguageManager(this._req, "rest");
  }
}

const updateActiveLanguage = async (req, res, next) => {
  const updateActiveLanguageRestController =
    new UpdateActiveLanguageRestController(req, res);
  try {
    await updateActiveLanguageRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateActiveLanguage;
