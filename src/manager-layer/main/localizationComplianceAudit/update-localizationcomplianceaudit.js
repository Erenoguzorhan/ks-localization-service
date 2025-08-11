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
const { dbUpdateLocalizationcomplianceaudit } = require("dbLayer");

class UpdateLocalizationComplianceAuditManager extends LocalizationComplianceAuditManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateLocalizationComplianceAudit",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "localizationComplianceAudit";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.localizationComplianceAuditId = this.localizationComplianceAuditId;
    jsonObj.status = this.status;
    jsonObj.missingKeys = this.missingKeys;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.localizationComplianceAuditId =
      request.params?.localizationComplianceAuditId;
    this.status = request.body?.status;
    this.missingKeys = request.body?.missingKeys;
    this.note = request.body?.note;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.localizationComplianceAuditId =
      request.mcpParams.localizationComplianceAuditId;
    this.status = request.mcpParams.status;
    this.missingKeys = request.mcpParams.missingKeys;
    this.note = request.mcpParams.note;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getLocalizationComplianceAuditById } = require("dbLayer");
    this.localizationComplianceAudit = await getLocalizationComplianceAuditById(
      this.localizationComplianceAuditId,
    );
    if (!this.localizationComplianceAudit) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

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
    // make an awaited call to the dbUpdateLocalizationcomplianceaudit function to update the localizationcomplianceaudit and return the result to the controller
    const localizationcomplianceaudit =
      await dbUpdateLocalizationcomplianceaudit(this);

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

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      status: this.status,
      missingKeys: this.missingKeys
        ? this.missingKeys
        : this.missingKeys_remove
          ? sequelize.fn(
              "array_remove",
              sequelize.col("missingKeys"),
              this.missingKeys_remove,
            )
          : this.missingKeys_append
            ? sequelize.fn(
                "array_append",
                sequelize.col("missingKeys"),
                this.missingKeys_append,
              )
            : undefined,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = UpdateLocalizationComplianceAuditManager;
