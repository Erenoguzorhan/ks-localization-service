const { HttpServerError, BadRequestError } = require("common");

const { LocalizationComplianceAudit } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getLocalizationComplianceAuditListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const localizationComplianceAudit =
      await LocalizationComplianceAudit.findAll({
        where: { ...query, isActive: true },
      });

    //should i add not found error or only return empty array?
    if (
      !localizationComplianceAudit ||
      localizationComplianceAudit.length === 0
    )
      return [];

    //      if (!localizationComplianceAudit || localizationComplianceAudit.length === 0) {
    //      throw new NotFoundError(
    //      `LocalizationComplianceAudit with the specified criteria not found`
    //  );
    //}

    return localizationComplianceAudit.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditListByQuery",
      err,
    );
  }
};

module.exports = getLocalizationComplianceAuditListByQuery;
