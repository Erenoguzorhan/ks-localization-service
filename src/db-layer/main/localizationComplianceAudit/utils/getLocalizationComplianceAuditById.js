const { HttpServerError } = require("common");

let { LocalizationComplianceAudit } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getLocalizationComplianceAuditById = async (
  localizationComplianceAuditId,
) => {
  try {
    const localizationComplianceAudit = Array.isArray(
      localizationComplianceAuditId,
    )
      ? await LocalizationComplianceAudit.findAll({
          where: {
            id: { [Op.in]: localizationComplianceAuditId },
            isActive: true,
          },
        })
      : await LocalizationComplianceAudit.findOne({
          where: {
            id: localizationComplianceAuditId,
            isActive: true,
          },
        });

    if (!localizationComplianceAudit) {
      return null;
    }
    return Array.isArray(localizationComplianceAuditId)
      ? localizationComplianceAudit.map((item) => item.getData())
      : localizationComplianceAudit.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditById",
      err,
    );
  }
};

module.exports = getLocalizationComplianceAuditById;
