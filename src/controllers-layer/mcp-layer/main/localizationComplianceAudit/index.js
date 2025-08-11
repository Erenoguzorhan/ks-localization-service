module.exports = (headers) => {
  // LocalizationComplianceAudit Db Object Rest Api Router
  const localizationComplianceAuditMcpRouter = [];
  // getLocalizationComplianceAudit controller
  localizationComplianceAuditMcpRouter.push(
    require("./get-localizationcomplianceaudit")(headers),
  );
  // createLocalizationComplianceAudit controller
  localizationComplianceAuditMcpRouter.push(
    require("./create-localizationcomplianceaudit")(headers),
  );
  // updateLocalizationComplianceAudit controller
  localizationComplianceAuditMcpRouter.push(
    require("./update-localizationcomplianceaudit")(headers),
  );
  // deleteLocalizationComplianceAudit controller
  localizationComplianceAuditMcpRouter.push(
    require("./delete-localizationcomplianceaudit")(headers),
  );
  // listLocalizationComplianceAudits controller
  localizationComplianceAuditMcpRouter.push(
    require("./list-localizationcomplianceaudits")(headers),
  );
  return localizationComplianceAuditMcpRouter;
};
