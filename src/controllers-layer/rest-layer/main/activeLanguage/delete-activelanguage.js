const { DeleteActiveLanguageManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class DeleteActiveLanguageRestController extends LocalizationRestController {
  constructor(req, res) {
    super("deleteActiveLanguage", "deleteactivelanguage", req, res);
    this.dataName = "activeLanguage";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteActiveLanguageManager(this._req, "rest");
  }
}

const deleteActiveLanguage = async (req, res, next) => {
  const deleteActiveLanguageRestController =
    new DeleteActiveLanguageRestController(req, res);
  try {
    await deleteActiveLanguageRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteActiveLanguage;
