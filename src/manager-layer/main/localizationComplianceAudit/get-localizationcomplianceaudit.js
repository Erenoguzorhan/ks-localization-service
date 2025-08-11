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
const { dbGetLocalizationcomplianceaudit } = require("dbLayer");

class GetLocalizationComplianceAuditManager extends LocalizationComplianceAuditManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getLocalizationComplianceAudit",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "localizationComplianceAudit";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.localizationComplianceAuditId = this.localizationComplianceAuditId;
  }

  readRestParameters(request) {
    this.localizationComplianceAuditId =
      request.params?.localizationComplianceAuditId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.localizationComplianceAuditId =
      request.mcpParams.localizationComplianceAuditId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.localizationComplianceAuditId == null) {
      throw new BadRequestError(
        "errMsg_localizationComplianceAuditIdisRequired",
      );
    }

    // ID
    if (
      this.localizationComplianceAuditId &&
      !isValidObjectId(this.localizationComplianceAuditId) &&
      !isValidUUID(this.localizationComplianceAuditId)
    ) {
      throw new BadRequestError(
        "errMsg_localizationComplianceAuditIdisNotAValidID",
      );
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
    // make an awaited call to the dbGetLocalizationcomplianceaudit function to get the localizationcomplianceaudit and return the result to the controller
    const localizationcomplianceaudit =
      await dbGetLocalizationcomplianceaudit(this);

    return localizationcomplianceaudit;
  }

  async getRouteQuery() {
    return {
      $and: [{ id: this.localizationComplianceAuditId }, { isActive: true }],
    };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = GetLocalizationComplianceAuditManager;
