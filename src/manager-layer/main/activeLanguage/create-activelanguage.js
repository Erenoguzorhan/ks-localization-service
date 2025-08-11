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
const { dbCreateActivelanguage } = require("dbLayer");

class CreateActiveLanguageManager extends ActiveLanguageManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createActiveLanguage",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "activeLanguage";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.lang = this.lang;
    jsonObj.displayLabel = this.displayLabel;
    jsonObj.isDefault = this.isDefault;
    jsonObj.enabled = this.enabled;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.lang = request.body?.lang;
    this.displayLabel = request.body?.displayLabel;
    this.isDefault = request.body?.isDefault;
    this.enabled = request.body?.enabled;
    this.note = request.body?.note;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.lang = request.mcpParams.lang;
    this.displayLabel = request.mcpParams.displayLabel;
    this.isDefault = request.mcpParams.isDefault;
    this.enabled = request.mcpParams.enabled;
    this.note = request.mcpParams.note;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.lang == null) {
      throw new BadRequestError("errMsg_langisRequired");
    }

    if (this.displayLabel == null) {
      throw new BadRequestError("errMsg_displayLabelisRequired");
    }

    if (this.isDefault == null) {
      throw new BadRequestError("errMsg_isDefaultisRequired");
    }

    if (this.enabled == null) {
      throw new BadRequestError("errMsg_enabledisRequired");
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
    // make an awaited call to the dbCreateActivelanguage function to create the activelanguage and return the result to the controller
    const activelanguage = await dbCreateActivelanguage(this);

    return activelanguage;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.activeLanguageId = this.id;
    if (!this.activeLanguageId) this.activeLanguageId = newUUID(false);

    const dataClause = {
      id: this.activeLanguageId,
      lang: this.lang,
      displayLabel: this.displayLabel,
      isDefault: this.isDefault,
      enabled: this.enabled,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = CreateActiveLanguageManager;
