const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { UserLanguagePreference } = require("models");
const { Op } = require("sequelize");

const getIdListOfUserLanguagePreferenceByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const userLanguagePreferenceProperties = [
      "id",
      "userId",
      "lang",
      "source",
      "lastChangedAt",
      "note",
    ];

    isValidField = userLanguagePreferenceProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof UserLanguagePreference[fieldName];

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

    let userLanguagePreferenceIdList =
      await UserLanguagePreference.findAll(options);

    if (
      !userLanguagePreferenceIdList ||
      userLanguagePreferenceIdList.length === 0
    ) {
      throw new NotFoundError(
        `UserLanguagePreference with the specified criteria not found`,
      );
    }

    userLanguagePreferenceIdList = userLanguagePreferenceIdList.map(
      (item) => item.id,
    );
    return userLanguagePreferenceIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingUserLanguagePreferenceIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfUserLanguagePreferenceByField;
