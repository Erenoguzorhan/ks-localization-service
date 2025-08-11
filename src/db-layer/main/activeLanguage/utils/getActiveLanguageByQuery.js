const { HttpServerError, BadRequestError } = require("common");

const { ActiveLanguage } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getActiveLanguageByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const activeLanguage = await ActiveLanguage.findOne({
      where: { ...query, isActive: true },
    });

    if (!activeLanguage) return null;
    return activeLanguage.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingActiveLanguageByQuery",
      err,
    );
  }
};

module.exports = getActiveLanguageByQuery;
