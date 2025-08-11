module.exports = (headers) => {
  // UserLanguagePreference Db Object Rest Api Router
  const userLanguagePreferenceMcpRouter = [];
  // getUserLanguagePreference controller
  userLanguagePreferenceMcpRouter.push(
    require("./get-userlanguagepreference")(headers),
  );
  // createUserLanguagePreference controller
  userLanguagePreferenceMcpRouter.push(
    require("./create-userlanguagepreference")(headers),
  );
  // updateUserLanguagePreference controller
  userLanguagePreferenceMcpRouter.push(
    require("./update-userlanguagepreference")(headers),
  );
  // deleteUserLanguagePreference controller
  userLanguagePreferenceMcpRouter.push(
    require("./delete-userlanguagepreference")(headers),
  );
  // listUserLanguagePreferences controller
  userLanguagePreferenceMcpRouter.push(
    require("./list-userlanguagepreferences")(headers),
  );
  return userLanguagePreferenceMcpRouter;
};
