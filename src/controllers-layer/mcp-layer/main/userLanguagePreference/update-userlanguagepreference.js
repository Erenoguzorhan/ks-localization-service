const { UpdateUserLanguagePreferenceManager } = require("managers");
const { z } = require("zod");

const LocalizationMcpController = require("../../LocalizationServiceMcpController");

class UpdateUserLanguagePreferenceMcpController extends LocalizationMcpController {
  constructor(params) {
    super(
      "updateUserLanguagePreference",
      "updateuserlanguagepreference",
      params,
    );
    this.dataName = "userLanguagePreference";
    this.crudType = "update";
  }

  createApiManager() {
    return new UpdateUserLanguagePreferenceManager(this.request, "mcp");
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
          "This id paremeter is used to select the required data object that will be updated",
        ),

      lang: z
        .string()
        .max(255)
        .optional()
        .describe(
          "Language code for user preference (e.g., 'en', 'tr'). Must match available system languages.",
        ),

      source: z
        .enum([])
        .optional()
        .describe(
          "Origin of the language setting: user, admin, auto (system).",
        ),

      lastChangedAt: z
        .string()
        .optional()
        .describe("Timestamp when the language preference was last updated."),

      note: z
        .string()
        .max(255)
        .optional()
        .describe("Optional note/comment regarding the preference record."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "updateUserLanguagePreference",
    description: "Update a user&#39;s language preference.",
    parameters: UpdateUserLanguagePreferenceMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const updateUserLanguagePreferenceMcpController =
        new UpdateUserLanguagePreferenceMcpController(mcpParams);
      try {
        const result =
          await updateUserLanguagePreferenceMcpController.processRequest();
        //return UpdateUserLanguagePreferenceMcpController.getOutputSchema().parse(result);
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
