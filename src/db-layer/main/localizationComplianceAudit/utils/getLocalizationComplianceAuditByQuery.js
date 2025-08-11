const { HttpServerError, BadRequestError } = require("common");

const { LocalizationComplianceAudit } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getLocalizationComplianceAuditByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const localizationComplianceAudit =
      await LocalizationComplianceAudit.findOne({
        where: { ...query, isActive: true },
      });

    if (!localizationComplianceAudit) return null;
    return localizationComplianceAudit.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditByQuery",
      err,
    );
  }
};

module.exports = getLocalizationComplianceAuditByQuery;
