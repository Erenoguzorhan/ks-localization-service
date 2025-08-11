const { CreateLocalizationComplianceAuditManager } = require("managers");

const LocalizationRestController = require("../../LocalizationServiceRestController");

class CreateLocalizationComplianceAuditRestController extends LocalizationRestController {
  constructor(req, res) {
    super(
      "createLocalizationComplianceAudit",
      "createlocalizationcomplianceaudit",
      req,
      res,
    );
    this.dataName = "localizationComplianceAudit";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateLocalizationComplianceAuditManager(this._req, "rest");
  }
}

const createLocalizationComplianceAudit = async (req, res, next) => {
  const createLocalizationComplianceAuditRestController =
    new CreateLocalizationComplianceAuditRestController(req, res);
  try {
    await createLocalizationComplianceAuditRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createLocalizationComplianceAudit;
