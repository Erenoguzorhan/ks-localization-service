const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");
const { Op } = require("sequelize");

const getUserLanguagePreferenceAggById = async (userLanguagePreferenceId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const userLanguagePreference = Array.isArray(userLanguagePreferenceId)
      ? await UserLanguagePreference.findAll({
          where: {
            id: { [Op.in]: userLanguagePreferenceId },
            isActive: true,
          },
          include: includes,
        })
      : await UserLanguagePreference.findOne({
          where: {
            id: userLanguagePreferenceId,
            isActive: true,
          },
          include: includes,
        });

    if (!userLanguagePreference) {
      return null;
    }

    const userLanguagePreferenceData =
      Array.isArray(userLanguagePreferenceId) &&
      userLanguagePreferenceId.length > 0
        ? userLanguagePreference.map((item) => item.getData())
        : userLanguagePreference.getData();
    await UserLanguagePreference.getCqrsJoins(userLanguagePreferenceData);
    return userLanguagePreferenceData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingUserLanguagePreferenceAggById",
      err,
    );
  }
};

module.exports = getUserLanguagePreferenceAggById;
