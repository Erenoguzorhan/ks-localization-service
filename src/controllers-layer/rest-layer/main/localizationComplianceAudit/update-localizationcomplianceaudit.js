const { UpdateLocalizationComplianceAuditManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class UpdateLocalizationComplianceAuditRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "updateLocalizationComplianceAudit",
      "updatelocalizationcomplianceaudit",
      req,
      res,
    );
    this.dataName = "localizationComplianceAudit";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateLocalizationComplianceAuditManager(this._req, "rest");
  }
}

const updateLocalizationComplianceAudit = async (req, res, next) => {
  const updateLocalizationComplianceAuditRestController =
    new UpdateLocalizationComplianceAuditRestController(req, res);
  try {
    await updateLocalizationComplianceAuditRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateLocalizationComplianceAudit;
