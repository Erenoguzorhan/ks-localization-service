module.exports = {
  createSession: () => {
    const SessionManager = require("./ks-session");
    return new SessionManager();
  },
};
