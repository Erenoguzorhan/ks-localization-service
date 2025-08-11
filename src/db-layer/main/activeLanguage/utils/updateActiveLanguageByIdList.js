const { HttpServerError } = require("common");

const { ActiveLanguage } = require("models");
const { Op } = require("sequelize");

const updateActiveLanguageByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await ActiveLanguage.update(dataClause, options);
    const activeLanguageIdList = rows.map((item) => item.id);
    return activeLanguageIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingActiveLanguageByIdList",
      err,
    );
  }
};

module.exports = updateActiveLanguageByIdList;
