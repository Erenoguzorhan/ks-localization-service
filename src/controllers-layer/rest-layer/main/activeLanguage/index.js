const express = require("express");

// ActiveLanguage Db Object Rest Api Router
const activeLanguageRouter = express.Router();

// add ActiveLanguage controllers

// getActiveLanguage controller
activeLanguageRouter.get(
  "/activelanguages/:activeLanguageId",
  require("./get-activelanguage"),
);
// createActiveLanguage controller
activeLanguageRouter.post(
  "/activelanguages",
  require("./create-activelanguage"),
);
// updateActiveLanguage controller
activeLanguageRouter.patch(
  "/activelanguages/:activeLanguageId",
  require("./update-activelanguage"),
);
// deleteActiveLanguage controller
activeLanguageRouter.delete(
  "/activelanguages/:activeLanguageId",
  require("./delete-activelanguage"),
);
// listActiveLanguages controller
activeLanguageRouter.get("/activelanguages", require("./list-activelanguages"));

module.exports = activeLanguageRouter;
