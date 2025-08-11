const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class LocalizationComplianceAuditQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("localizationComplianceAudit", [], Op.and, Op.eq, input, wClause);
  }
}
class LocalizationComplianceAuditQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("localizationComplianceAudit", []);
  }
}

module.exports = {
  LocalizationComplianceAuditQueryCache,
  LocalizationComplianceAuditQueryCacheInvalidator,
};
