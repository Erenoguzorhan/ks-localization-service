const { EntityCache } = require("common");

class UserLanguagePreferenceEntityCache extends EntityCache {
  constructor() {
    super("userLanguagePreference", ["userId"]);
  }

  async getUserLanguagePreferenceById(userLanguagePreferenceId) {
    const result = await getEntityFromCache(userLanguagePreferenceId);
    return result;
  }

  async getUserLanguagePreferences(input) {
    const query = {};

    const result = await selectEntityFromCache(query);
    return result;
  }
}

module.exports = {
  UserLanguagePreferenceEntityCache,
};
