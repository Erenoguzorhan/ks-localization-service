module.exports = (headers) => {
  // ActiveLanguage Db Object Rest Api Router
  const activeLanguageMcpRouter = [];
  // getActiveLanguage controller
  activeLanguageMcpRouter.push(require("./get-activelanguage")(headers));
  // createActiveLanguage controller
  activeLanguageMcpRouter.push(require("./create-activelanguage")(headers));
  // updateActiveLanguage controller
  activeLanguageMcpRouter.push(require("./update-activelanguage")(headers));
  // deleteActiveLanguage controller
  activeLanguageMcpRouter.push(require("./delete-activelanguage")(headers));
  // listActiveLanguages controller
  activeLanguageMcpRouter.push(require("./list-activelanguages")(headers));
  return activeLanguageMcpRouter;
};
