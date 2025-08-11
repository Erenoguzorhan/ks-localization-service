const { CreateActiveLanguageManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class CreateActiveLanguageRestController extends LocalizationRestController {
  constructor(req, res) {
    super("createActiveLanguage", "createactivelanguage", req, res);
    this.dataName = "activeLanguage";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateActiveLanguageManager(this._req, "rest");
  }
}

const createActiveLanguage = async (req, res, next) => {
  const createActiveLanguageRestController =
    new CreateActiveLanguageRestController(req, res);
  try {
    await createActiveLanguageRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createActiveLanguage;
