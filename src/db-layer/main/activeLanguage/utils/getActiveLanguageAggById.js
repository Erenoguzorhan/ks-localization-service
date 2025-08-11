const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  UserLanguagePreference,
  ActiveLanguage,
  LocalizationComplianceAudit,
} = require("models");
const { Op } = require("sequelize");

const getActiveLanguageAggById = async (activeLanguageId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const activeLanguage = Array.isArray(activeLanguageId)
      ? await ActiveLanguage.findAll({
          where: {
            id: { [Op.in]: activeLanguageId },
            isActive: true,
          },
          include: includes,
        })
      : await ActiveLanguage.findOne({
          where: {
            id: activeLanguageId,
            isActive: true,
          },
          include: includes,
        });

    if (!activeLanguage) {
      return null;
    }

    const activeLanguageData =
      Array.isArray(activeLanguageId) && activeLanguageId.length > 0
        ? activeLanguage.map((item) => item.getData())
        : activeLanguage.getData();
    await ActiveLanguage.getCqrsJoins(activeLanguageData);
    return activeLanguageData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingActiveLanguageAggById",
      err,
    );
  }
};

module.exports = getActiveLanguageAggById;
