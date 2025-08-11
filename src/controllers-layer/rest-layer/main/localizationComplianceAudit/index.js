const express = require("express");

// LocalizationComplianceAudit Db Object Rest Api Router
const localizationComplianceAuditRouter = express.Router();

// add LocalizationComplianceAudit controllers

// getLocalizationComplianceAudit controller
localizationComplianceAuditRouter.get(
  "/localizationcomplianceaudits/:localizationComplianceAuditId",
  require("./get-localizationcomplianceaudit"),
);
// createLocalizationComplianceAudit controller
localizationComplianceAuditRouter.post(
  "/localizationcomplianceaudits",
  require("./create-localizationcomplianceaudit"),
);
// updateLocalizationComplianceAudit controller
localizationComplianceAuditRouter.patch(
  "/localizationcomplianceaudits/:localizationComplianceAuditId",
  require("./update-localizationcomplianceaudit"),
);
// deleteLocalizationComplianceAudit controller
localizationComplianceAuditRouter.delete(
  "/localizationcomplianceaudits/:localizationComplianceAuditId",
  require("./delete-localizationcomplianceaudit"),
);
// listLocalizationComplianceAudits controller
localizationComplianceAuditRouter.get(
  "/localizationcomplianceaudits",
  require("./list-localizationcomplianceaudits"),
);

module.exports = localizationComplianceAuditRouter;
