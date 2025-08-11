const { HttpServerError, BadRequestError } = require("common");

const { UserLanguagePreference } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getUserLanguagePreferenceListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const userLanguagePreference = await UserLanguagePreference.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!userLanguagePreference || userLanguagePreference.length === 0)
      return [];

    //      if (!userLanguagePreference || userLanguagePreference.length === 0) {
    //      throw new NotFoundError(
    //      `UserLanguagePreference with the specified criteria not found`
    //  );
    //}

    return userLanguagePreference.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingUserLanguagePreferenceListByQuery",
      err,
    );
  }
};

module.exports = getUserLanguagePreferenceListByQuery;
