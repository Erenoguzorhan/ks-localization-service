const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");
const { Op } = require("sequelize");

const getLocalizationComplianceAuditAggById = async (
  localizationComplianceAuditId,
) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const localizationComplianceAudit = Array.isArray(
      localizationComplianceAuditId,
    )
      ? await LocalizationComplianceAudit.findAll({
          where: {
            id: { [Op.in]: localizationComplianceAuditId },
            isActive: true,
          },
          include: includes,
        })
      : await LocalizationComplianceAudit.findOne({
          where: {
            id: localizationComplianceAuditId,
            isActive: true,
          },
          include: includes,
        });

    if (!localizationComplianceAudit) {
      return null;
    }

    const localizationComplianceAuditData =
      Array.isArray(localizationComplianceAuditId) &&
      localizationComplianceAuditId.length > 0
        ? localizationComplianceAudit.map((item) => item.getData())
        : localizationComplianceAudit.getData();
    await LocalizationComplianceAudit.getCqrsJoins(
      localizationComplianceAuditData,
    );
    return localizationComplianceAuditData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditAggById",
      err,
    );
  }
};

module.exports = getLocalizationComplianceAuditAggById;
