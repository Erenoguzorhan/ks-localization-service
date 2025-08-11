const { GetLocalizationComplianceAuditManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class GetLocalizationComplianceAuditRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "getLocalizationComplianceAudit",
      "getlocalizationcomplianceaudit",
      req,
      res,
    );
    this.dataName = "localizationComplianceAudit";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetLocalizationComplianceAuditManager(this._req, "rest");
  }
}

const getLocalizationComplianceAudit = async (req, res, next) => {
  const getLocalizationComplianceAuditRestController =
    new GetLocalizationComplianceAuditRestController(req, res);
  try {
    await getLocalizationComplianceAuditRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getLocalizationComplianceAudit;
