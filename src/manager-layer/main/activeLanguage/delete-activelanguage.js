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
const { dbDeleteActivelanguage } = require("dbLayer");

class DeleteActiveLanguageManager extends ActiveLanguageManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteActiveLanguage",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "activeLanguage";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.activeLanguageId = this.activeLanguageId;
  }

  readRestParameters(request) {
    this.activeLanguageId = request.params?.activeLanguageId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.activeLanguageId = request.mcpParams.activeLanguageId;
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
    // make an awaited call to the dbDeleteActivelanguage function to delete the activelanguage and return the result to the controller
    const activelanguage = await dbDeleteActivelanguage(this);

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
}

module.exports = DeleteActiveLanguageManager;
