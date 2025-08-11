const {
  getUserLanguagePreferenceById,
  getIdListOfUserLanguagePreferenceByField,
} = require("dbLayer");
const {
  getActiveLanguageById,
  getIdListOfActiveLanguageByField,
} = require("dbLayer");
const {
  getLocalizationComplianceAuditById,
  getIdListOfLocalizationComplianceAuditByField,
} = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexUserLanguagePreferenceData = async () => {
  const userLanguagePreferenceIndexer = new ElasticIndexer(
    "userLanguagePreference",
    { isSilent: true },
  );
  console.log("Starting to update indexes for UserLanguagePreference");

  const idList =
    (await getIdListOfUserLanguagePreferenceByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getUserLanguagePreferenceById(chunk);
    if (dataList.length) {
      await userLanguagePreferenceIndexer.indexBulkData(dataList);
      await userLanguagePreferenceIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexActiveLanguageData = async () => {
  const activeLanguageIndexer = new ElasticIndexer("activeLanguage", {
    isSilent: true,
  });
  console.log("Starting to update indexes for ActiveLanguage");

  const idList =
    (await getIdListOfActiveLanguageByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getActiveLanguageById(chunk);
    if (dataList.length) {
      await activeLanguageIndexer.indexBulkData(dataList);
      await activeLanguageIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexLocalizationComplianceAuditData = async () => {
  const localizationComplianceAuditIndexer = new ElasticIndexer(
    "localizationComplianceAudit",
    { isSilent: true },
  );
  console.log("Starting to update indexes for LocalizationComplianceAudit");

  const idList =
    (await getIdListOfLocalizationComplianceAuditByField("isActive", true)) ??
    [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getLocalizationComplianceAuditById(chunk);
    if (dataList.length) {
      await localizationComplianceAuditIndexer.indexBulkData(dataList);
      await localizationComplianceAuditIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexUserLanguagePreferenceData();
    console.log(
      "UserLanguagePreference agregated data is indexed, total userLanguagePreferences:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing UserLanguagePreference data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexActiveLanguageData();
    console.log(
      "ActiveLanguage agregated data is indexed, total activeLanguages:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing ActiveLanguage data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexLocalizationComplianceAuditData();
    console.log(
      "LocalizationComplianceAudit agregated data is indexed, total localizationComplianceAudits:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing LocalizationComplianceAudit data",
      err.toString(),
    );
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
