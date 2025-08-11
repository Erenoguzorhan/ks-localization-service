const ActiveLanguageManager = require("./ActiveLanguageManager");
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
const { dbUpdateActivelanguage } = require("dbLayer");

class UpdateActiveLanguageManager extends ActiveLanguageManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateActiveLanguage",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "activeLanguage";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.activeLanguageId = this.activeLanguageId;
    jsonObj.displayLabel = this.displayLabel;
    jsonObj.isDefault = this.isDefault;
    jsonObj.enabled = this.enabled;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.activeLanguageId = request.params?.activeLanguageId;
    this.displayLabel = request.body?.displayLabel;
    this.isDefault = request.body?.isDefault;
    this.enabled = request.body?.enabled;
    this.note = request.body?.note;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.activeLanguageId = request.mcpParams.activeLanguageId;
    this.displayLabel = request.mcpParams.displayLabel;
    this.isDefault = request.mcpParams.isDefault;
    this.enabled = request.mcpParams.enabled;
    this.note = request.mcpParams.note;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getActiveLanguageById } = require("dbLayer");
    this.activeLanguage = await getActiveLanguageById(this.activeLanguageId);
    if (!this.activeLanguage) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.activeLanguageId == null) {
      throw new BadRequestError("errMsg_activeLanguageIdisRequired");
    }

    // ID
    if (
      this.activeLanguageId &&
      !isValidObjectId(this.activeLanguageId) &&
      !isValidUUID(this.activeLanguageId)
    ) {
      throw new BadRequestError("errMsg_activeLanguageIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.activeLanguage?._owner === this.session.userId;
  }

  checkAbsolute() {
    // Check if user has an absolute role to ignore all authorization validations and return
    if (this.userHasRole(this.ROLES.admin)) {
      this.absoluteAuth = true;
      return true;
    }
    return false;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateActivelanguage function to update the activelanguage and return the result to the controller
    const activelanguage = await dbUpdateActivelanguage(this);

    return activelanguage;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.activeLanguageId }, { isActive: true }] };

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
      displayLabel: this.displayLabel,
      isDefault: this.isDefault,
      enabled: this.enabled,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = UpdateActiveLanguageManager;
