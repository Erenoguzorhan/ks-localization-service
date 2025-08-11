const express = require("express");

// UserLanguagePreference Db Object Rest Api Router
const userLanguagePreferenceRouter = express.Router();

// add UserLanguagePreference controllers

// getUserLanguagePreference controller
userLanguagePreferenceRouter.get(
  "/userlanguagepreferences/:userLanguagePreferenceId",
  require("./get-userlanguagepreference"),
);
// createUserLanguagePreference controller
userLanguagePreferenceRouter.post(
  "/userlanguagepreferences",
  require("./create-userlanguagepreference"),
);
// updateUserLanguagePreference controller
userLanguagePreferenceRouter.patch(
  "/userlanguagepreferences/:userLanguagePreferenceId",
  require("./update-userlanguagepreference"),
);
// deleteUserLanguagePreference controller
userLanguagePreferenceRouter.delete(
  "/userlanguagepreferences/:userLanguagePreferenceId",
  require("./delete-userlanguagepreference"),
);
// listUserLanguagePreferences controller
userLanguagePreferenceRouter.get(
  "/userlanguagepreferences",
  require("./list-userlanguagepreferences"),
);

module.exports = userLanguagePreferenceRouter;
