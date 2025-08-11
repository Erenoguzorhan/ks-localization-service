const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class ActiveLanguageQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("activeLanguage", [], Op.and, Op.eq, input, wClause);
  }
}
class ActiveLanguageQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("activeLanguage", []);
  }
}

module.exports = {
  ActiveLanguageQueryCache,
  ActiveLanguageQueryCacheInvalidator,
};
