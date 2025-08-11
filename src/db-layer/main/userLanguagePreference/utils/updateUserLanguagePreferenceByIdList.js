const { HttpServerError } = require("common");

const { UserLanguagePreference } = require("models");
const { Op } = require("sequelize");

const updateUserLanguagePreferenceByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await UserLanguagePreference.update(
      dataClause,
      options,
    );
    const userLanguagePreferenceIdList = rows.map((item) => item.id);
    return userLanguagePreferenceIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingUserLanguagePreferenceByIdList",
      err,
    );
  }
};

module.exports = updateUserLanguagePreferenceByIdList;
