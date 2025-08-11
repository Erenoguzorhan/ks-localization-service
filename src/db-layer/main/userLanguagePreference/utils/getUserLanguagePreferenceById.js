const { HttpServerError } = require("common");

let { UserLanguagePreference } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getUserLanguagePreferenceById = async (userLanguagePreferenceId) => {
  try {
    const userLanguagePreference = Array.isArray(userLanguagePreferenceId)
      ? await UserLanguagePreference.findAll({
          where: {
            id: { [Op.in]: userLanguagePreferenceId },
            isActive: true,
          },
        })
      : await UserLanguagePreference.findOne({
          where: {
            id: userLanguagePreferenceId,
            isActive: true,
          },
        });

    if (!userLanguagePreference) {
      return null;
    }
    return Array.isArray(userLanguagePreferenceId)
      ? userLanguagePreference.map((item) => item.getData())
      : userLanguagePreference.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingUserLanguagePreferenceById",
      err,
    );
  }
};

module.exports = getUserLanguagePreferenceById;
