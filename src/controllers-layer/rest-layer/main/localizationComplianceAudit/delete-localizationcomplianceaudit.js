const { DeleteLocalizationComplianceAuditManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class DeleteLocalizationComplianceAuditRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "deleteLocalizationComplianceAudit",
      "deletelocalizationcomplianceaudit",
      req,
      res,
    );
    this.dataName = "localizationComplianceAudit";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteLocalizationComplianceAuditManager(this._req, "rest");
  }
}

const deleteLocalizationComplianceAudit = async (req, res, next) => {
  const deleteLocalizationComplianceAuditRestController =
    new DeleteLocalizationComplianceAuditRestController(req, res);
  try {
    await deleteLocalizationComplianceAuditRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteLocalizationComplianceAudit;
