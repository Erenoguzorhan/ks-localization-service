const { ListLocalizationComplianceAuditsManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class ListLocalizationComplianceAuditsRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "listLocalizationComplianceAudits",
      "listlocalizationcomplianceaudits",
      req,
      res,
    );
    this.dataName = "localizationComplianceAudits";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListLocalizationComplianceAuditsManager(this._req, "rest");
  }
}

const listLocalizationComplianceAudits = async (req, res, next) => {
  const listLocalizationComplianceAuditsRestController =
    new ListLocalizationComplianceAuditsRestController(req, res);
  try {
    await listLocalizationComplianceAuditsRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listLocalizationComplianceAudits;
