const { HttpServerError } = require("common");

let { ActiveLanguage } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getActiveLanguageById = async (activeLanguageId) => {
  try {
    const activeLanguage = Array.isArray(activeLanguageId)
      ? await ActiveLanguage.findAll({
          where: {
            id: { [Op.in]: activeLanguageId },
            isActive: true,
          },
        })
      : await ActiveLanguage.findOne({
          where: {
            id: activeLanguageId,
            isActive: true,
          },
        });

    if (!activeLanguage) {
      return null;
    }
    return Array.isArray(activeLanguageId)
      ? activeLanguage.map((item) => item.getData())
      : activeLanguage.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingActiveLanguageById",
      err,
    );
  }
};

module.exports = getActiveLanguageById;
