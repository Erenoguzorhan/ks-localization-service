const UserLanguagePreferenceManager = require("./UserLanguagePreferenceManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbGetUserlanguagepreference } = require("dbLayer");

class GetUserLanguagePreferenceManager extends UserLanguagePreferenceManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getUserLanguagePreference",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "userLanguagePreference";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userLanguagePreferenceId = this.userLanguagePreferenceId;
  }

  readRestParameters(request) {
    this.userLanguagePreferenceId = request.params?.userLanguagePreferenceId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userLanguagePreferenceId = request.mcpParams.userLanguagePreferenceId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userLanguagePreferenceId == null) {
      throw new BadRequestError("errMsg_userLanguagePreferenceIdisRequired");
    }

    // ID
    if (
      this.userLanguagePreferenceId &&
      !isValidObjectId(this.userLanguagePreferenceId) &&
      !isValidUUID(this.userLanguagePreferenceId)
    ) {
      throw new BadRequestError("errMsg_userLanguagePreferenceIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.userLanguagePreference?._owner === this.session.userId;
  }

  checkAbsolute() {
    // Check if user has an absolute role to ignore all authorization validations and return
    if (this.userHasRole(this.ROLES.admin)) {
      this.absoluteAuth = true;
      return true;
    }
    return false;
  }

  async checkLayer3AuthValidations() {
    // check ownership of the record agianst the session user
    if (!this.isOwner) {
      throw new ForbiddenError(
        "errMsg_userLanguagePreferenceCanBeAccessedByOwner",
      );
    }

    //check "403" validations
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetUserlanguagepreference function to get the userlanguagepreference and return the result to the controller
    const userlanguagepreference = await dbGetUserlanguagepreference(this);

    return userlanguagepreference;
  }

  async getRouteQuery() {
    return {
      $and: [{ id: this.userLanguagePreferenceId }, { isActive: true }],
    };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = GetUserLanguagePreferenceManager;
