const { ListActiveLanguagesManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class ListActiveLanguagesRestController extends LocalizationRestController {
  constructor(req, res) {
    super("listActiveLanguages", "listactivelanguages", req, res);
    this.dataName = "activeLanguages";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListActiveLanguagesManager(this._req, "rest");
  }
}

const listActiveLanguages = async (req, res, next) => {
  const listActiveLanguagesRestController =
    new ListActiveLanguagesRestController(req, res);
  try {
    await listActiveLanguagesRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listActiveLanguages;
