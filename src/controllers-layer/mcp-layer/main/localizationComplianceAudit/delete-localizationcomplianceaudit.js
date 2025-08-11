const { DeleteLocalizationComplianceAuditManager } = require("managers");
const { z } = require("zod");

const LocalizationMcpController = require("../../LocalizationServiceMcpController");

class DeleteLocalizationComplianceAuditMcpController extends LocalizationMcpController {
  constructor(params) {
    super(
      "deleteLocalizationComplianceAudit",
      "deletelocalizationcomplianceaudit",
      params,
    );
    this.dataName = "localizationComplianceAudit";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeleteLocalizationComplianceAuditManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        localizationComplianceAudit: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            checkDate: z
              .string()
              .describe("Date/time of the compliance audit."),
            status: z
              .enum(["pass", "fail", "incomplete"])
              .describe(
                "Status of the audit/compliance (pass, fail, incomplete).",
              ),
            missingKeys: z.array(
              z
                .string()
                .max(255)
                .optional()
                .nullable()
                .describe(
                  "List of missing translation keys or sections detected (if any).",
                ),
            ),
            note: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Optional descriptive note."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Audit/checks for i18n coverage in the system and compliance for required languages. Admin use only.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      localizationComplianceAuditId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be deleted",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "deleteLocalizationComplianceAudit",
    description: "Delete/deactivate an i18n compliance audit entry (admin).",
    parameters: DeleteLocalizationComplianceAuditMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deleteLocalizationComplianceAuditMcpController =
        new DeleteLocalizationComplianceAuditMcpController(mcpParams);
      try {
        const result =
          await deleteLocalizationComplianceAuditMcpController.processRequest();
        //return DeleteLocalizationComplianceAuditMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
