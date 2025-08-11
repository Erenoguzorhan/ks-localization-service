const { NotAuthenticatedError, ForbiddenError } = require("common");
const { hexaLogger } = require("common");
const HexaAuth = require("./hexa-auth");

class KsSession extends HexaAuth {
  constructor() {
    super();
    this.ROLES = {};

    this.projectName = "ks";
    this.projectCodename = "ks";
    this.isJWT = true;
    this.isJWTAuthRSA = true;
    this.isRemoteAuth = false;
    this.useRemoteSession = false;
  }
}

module.exports = KsSession;
