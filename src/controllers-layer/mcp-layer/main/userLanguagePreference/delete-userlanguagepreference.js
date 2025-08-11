const { DeleteUserLanguagePreferenceManager } = require("managers");
const { z } = require("zod");

const LocalizationMcpController = require("../../LocalizationServiceMcpController");

class DeleteUserLanguagePreferenceMcpController extends LocalizationMcpController {
  constructor(params) {
    super(
      "deleteUserLanguagePreference",
      "deleteuserlanguagepreference",
      params,
    );
    this.dataName = "userLanguagePreference";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeleteUserLanguagePreferenceManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        userLanguagePreference: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z
              .string()
              .uuid()
              .describe(
                "Foreign key to auth.user table. Only one language preference per user.",
              ),
            lang: z
              .string()
              .max(255)
              .describe(
                "Language code for user preference (e.g., 'en', 'tr'). Must match available system languages.",
              ),
            source: z
              .enum(["user", "admin", "auto"])
              .describe(
                "Origin of the language setting: user, admin, auto (system).",
              ),
            lastChangedAt: z
              .string()
              .describe(
                "Timestamp when the language preference was last updated.",
              ),
            note: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe(
                "Optional note/comment regarding the preference record.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents the language preference of a user. Uniquely associated to a user; updated on profile or localization change.",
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
      userLanguagePreferenceId: z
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
    name: "deleteUserLanguagePreference",
    description: "Delete or deactivate a user&#39;s language preference.",
    parameters: DeleteUserLanguagePreferenceMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deleteUserLanguagePreferenceMcpController =
        new DeleteUserLanguagePreferenceMcpController(mcpParams);
      try {
        const result =
          await deleteUserLanguagePreferenceMcpController.processRequest();
        //return DeleteUserLanguagePreferenceMcpController.getOutputSchema().parse(result);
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
