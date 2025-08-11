const { HttpServerError, BadRequestError } = require("common");

const { UserLanguagePreference } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getUserLanguagePreferenceByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const userLanguagePreference = await UserLanguagePreference.findOne({
      where: { ...query, isActive: true },
    });

    if (!userLanguagePreference) return null;
    return userLanguagePreference.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingUserLanguagePreferenceByQuery",
      err,
    );
  }
};

module.exports = getUserLanguagePreferenceByQuery;
