const { HttpServerError } = require("common");

const { LocalizationComplianceAudit } = require("models");
const { Op } = require("sequelize");

const updateLocalizationComplianceAuditByIdList = async (
  idList,
  dataClause,
) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await LocalizationComplianceAudit.update(
      dataClause,
      options,
    );
    const localizationComplianceAuditIdList = rows.map((item) => item.id);
    return localizationComplianceAuditIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingLocalizationComplianceAuditByIdList",
      err,
    );
  }
};

module.exports = updateLocalizationComplianceAuditByIdList;
