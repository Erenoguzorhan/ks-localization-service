const { GetActiveLanguageManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class GetActiveLanguageRestController extends LocalizationRestController {
  constructor(req, res) {
    super("getActiveLanguage", "getactivelanguage", req, res);
    this.dataName = "activeLanguage";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetActiveLanguageManager(this._req, "rest");
  }
}

const getActiveLanguage = async (req, res, next) => {
  const getActiveLanguageRestController = new GetActiveLanguageRestController(
    req,
    res,
  );
  try {
    await getActiveLanguageRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getActiveLanguage;
