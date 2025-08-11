const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { ActiveLanguage } = require("models");
const { Op } = require("sequelize");

const getIdListOfActiveLanguageByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const activeLanguageProperties = [
      "id",
      "lang",
      "displayLabel",
      "isDefault",
      "enabled",
      "note",
    ];

    isValidField = activeLanguageProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof ActiveLanguage[fieldName];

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

    let activeLanguageIdList = await ActiveLanguage.findAll(options);

    if (!activeLanguageIdList || activeLanguageIdList.length === 0) {
      throw new NotFoundError(
        `ActiveLanguage with the specified criteria not found`,
      );
    }

    activeLanguageIdList = activeLanguageIdList.map((item) => item.id);
    return activeLanguageIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingActiveLanguageIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfActiveLanguageByField;
