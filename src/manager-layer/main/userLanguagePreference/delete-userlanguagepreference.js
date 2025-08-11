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
const { dbDeleteUserlanguagepreference } = require("dbLayer");

class DeleteUserLanguagePreferenceManager extends UserLanguagePreferenceManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteUserLanguagePreference",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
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

  async fetchInstance() {
    const { getUserLanguagePreferenceById } = require("dbLayer");
    this.userLanguagePreference = await getUserLanguagePreferenceById(
      this.userLanguagePreferenceId,
    );
    if (!this.userLanguagePreference) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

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
    // make an awaited call to the dbDeleteUserlanguagepreference function to delete the userlanguagepreference and return the result to the controller
    const userlanguagepreference = await dbDeleteUserlanguagepreference(this);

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

module.exports = DeleteUserLanguagePreferenceManager;
