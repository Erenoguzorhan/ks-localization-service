module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    userLanguagePreferenceMcpRouter: require("./userLanguagePreference")(
      headers,
    ),
    activeLanguageMcpRouter: require("./activeLanguage")(headers),
    localizationComplianceAuditMcpRouter:
      require("./localizationComplianceAudit")(headers),
  };
};
