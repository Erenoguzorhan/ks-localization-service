const LocalizationComplianceAuditManager = require("./LocalizationComplianceAuditManager");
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
const { dbCreateLocalizationcomplianceaudit } = require("dbLayer");

class CreateLocalizationComplianceAuditManager extends LocalizationComplianceAuditManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createLocalizationComplianceAudit",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "localizationComplianceAudit";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.checkDate = this.checkDate;
    jsonObj.status = this.status;
    jsonObj.missingKeys = this.missingKeys;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.checkDate = request.body?.checkDate;
    this.status = request.body?.status;
    this.missingKeys = request.body?.missingKeys;
    this.note = request.body?.note;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.checkDate = request.mcpParams.checkDate;
    this.status = request.mcpParams.status;
    this.missingKeys = request.mcpParams.missingKeys;
    this.note = request.mcpParams.note;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.checkDate == null) {
      throw new BadRequestError("errMsg_checkDateisRequired");
    }

    if (this.status == null) {
      throw new BadRequestError("errMsg_statusisRequired");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner =
      this.localizationComplianceAudit?._owner === this.session.userId;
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
    // make an awaited call to the dbCreateLocalizationcomplianceaudit function to create the localizationcomplianceaudit and return the result to the controller
    const localizationcomplianceaudit =
      await dbCreateLocalizationcomplianceaudit(this);

    return localizationcomplianceaudit;
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.localizationComplianceAuditId = this.id;
    if (!this.localizationComplianceAuditId)
      this.localizationComplianceAuditId = newUUID(false);

    const dataClause = {
      id: this.localizationComplianceAuditId,
      checkDate: this.checkDate,
      status: this.status,
      missingKeys: this.missingKeys,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = CreateLocalizationComplianceAuditManager;
