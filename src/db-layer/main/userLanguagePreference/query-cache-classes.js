const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class UserLanguagePreferenceQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("userLanguagePreference", [], Op.and, Op.eq, input, wClause);
  }
}
class UserLanguagePreferenceQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("userLanguagePreference", []);
  }
}

module.exports = {
  UserLanguagePreferenceQueryCache,
  UserLanguagePreferenceQueryCacheInvalidator,
};
