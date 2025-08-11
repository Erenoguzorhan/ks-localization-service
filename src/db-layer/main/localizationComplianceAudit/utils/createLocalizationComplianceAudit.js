const { HttpServerError, BadRequestError } = require("common");

const { ElasticIndexer } = require("serviceCommon");

const { LocalizationComplianceAudit } = require("models");
const { hexaLogger, newUUID } = require("common");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer(
    "localizationComplianceAudit",
    this.session,
    this.requestId,
  );
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = ["checkDate", "status"];

  requiredFields.forEach((field) => {
    if (data[field] === null || data[field] === undefined) {
      throw new BadRequestError(
        `Field "${field}" is required and cannot be null or undefined.`,
      );
    }
  });

  if (!data.id) {
    data.id = newUUID();
  }
};

const createLocalizationComplianceAudit = async (data) => {
  try {
    validateData(data);

    const newlocalizationComplianceAudit =
      await LocalizationComplianceAudit.create(data);
    const _data = newlocalizationComplianceAudit.getData();
    await indexDataToElastic(_data);
    return _data;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenCreatingLocalizationComplianceAudit",
      err,
    );
  }
};

module.exports = createLocalizationComplianceAudit;
