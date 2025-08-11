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
const { dbCreateUserlanguagepreference } = require("dbLayer");

class CreateUserLanguagePreferenceManager extends UserLanguagePreferenceManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createUserLanguagePreference",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "userLanguagePreference";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userId = this.userId;
    jsonObj.lang = this.lang;
    jsonObj.source = this.source;
    jsonObj.lastChangedAt = this.lastChangedAt;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.userId = request.body?.userId;
    this.lang = request.body?.lang;
    this.source = request.body?.source;
    this.lastChangedAt = request.body?.lastChangedAt;
    this.note = request.body?.note;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userId = request.mcpParams.userId;
    this.lang = request.mcpParams.lang;
    this.source = request.mcpParams.source;
    this.lastChangedAt = request.mcpParams.lastChangedAt;
    this.note = request.mcpParams.note;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.lang == null) {
      throw new BadRequestError("errMsg_langisRequired");
    }

    if (this.source == null) {
      throw new BadRequestError("errMsg_sourceisRequired");
    }

    if (this.lastChangedAt == null) {
      throw new BadRequestError("errMsg_lastChangedAtisRequired");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.userLanguagePreference?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateUserlanguagepreference function to create the userlanguagepreference and return the result to the controller
    const userlanguagepreference = await dbCreateUserlanguagepreference(this);

    return userlanguagepreference;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.userLanguagePreferenceId = this.id;
    if (!this.userLanguagePreferenceId)
      this.userLanguagePreferenceId = newUUID(false);

    const dataClause = {
      id: this.userLanguagePreferenceId,
      userId: this.userId,
      lang: this.lang,
      source: this.source,
      lastChangedAt: this.lastChangedAt,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = CreateUserLanguagePreferenceManager;
