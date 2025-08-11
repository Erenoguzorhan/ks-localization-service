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
const { dbUpdateUserlanguagepreference } = require("dbLayer");

class UpdateUserLanguagePreferenceManager extends UserLanguagePreferenceManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateUserLanguagePreference",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "userLanguagePreference";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userLanguagePreferenceId = this.userLanguagePreferenceId;
    jsonObj.lang = this.lang;
    jsonObj.source = this.source;
    jsonObj.lastChangedAt = this.lastChangedAt;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.userLanguagePreferenceId = request.params?.userLanguagePreferenceId;
    this.lang = request.body?.lang;
    this.source = request.body?.source;
    this.lastChangedAt = request.body?.lastChangedAt;
    this.note = request.body?.note;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userLanguagePreferenceId = request.mcpParams.userLanguagePreferenceId;
    this.lang = request.mcpParams.lang;
    this.source = request.mcpParams.source;
    this.lastChangedAt = request.mcpParams.lastChangedAt;
    this.note = request.mcpParams.note;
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
    // make an awaited call to the dbUpdateUserlanguagepreference function to update the userlanguagepreference and return the result to the controller
    const userlanguagepreference = await dbUpdateUserlanguagepreference(this);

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

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      lang: this.lang,
      source: this.source,
      lastChangedAt: this.lastChangedAt,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = UpdateUserLanguagePreferenceManager;
