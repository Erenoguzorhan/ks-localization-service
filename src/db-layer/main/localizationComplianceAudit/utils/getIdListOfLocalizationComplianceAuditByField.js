const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { LocalizationComplianceAudit } = require("models");
const { Op } = require("sequelize");

const getIdListOfLocalizationComplianceAuditByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const localizationComplianceAuditProperties = [
      "id",
      "checkDate",
      "status",
      "missingKeys",
      "note",
    ];

    isValidField = localizationComplianceAuditProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof LocalizationComplianceAudit[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let localizationComplianceAuditIdList =
      await LocalizationComplianceAudit.findAll(options);

    if (
      !localizationComplianceAuditIdList ||
      localizationComplianceAuditIdList.length === 0
    ) {
      throw new NotFoundError(
        `LocalizationComplianceAudit with the specified criteria not found`,
      );
    }

    localizationComplianceAuditIdList = localizationComplianceAuditIdList.map(
      (item) => item.id,
    );
    return localizationComplianceAuditIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLocalizationComplianceAuditIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfLocalizationComplianceAuditByField;
