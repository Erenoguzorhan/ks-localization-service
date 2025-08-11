const { HttpServerError, BadRequestError } = require("common");

const { ActiveLanguage } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getActiveLanguageListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const activeLanguage = await ActiveLanguage.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!activeLanguage || activeLanguage.length === 0) return [];

    //      if (!activeLanguage || activeLanguage.length === 0) {
    //      throw new NotFoundError(
    //      `ActiveLanguage with the specified criteria not found`
    //  );
    //}

    return activeLanguage.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingActiveLanguageListByQuery",
      err,
    );
  }
};

module.exports = getActiveLanguageListByQuery;
