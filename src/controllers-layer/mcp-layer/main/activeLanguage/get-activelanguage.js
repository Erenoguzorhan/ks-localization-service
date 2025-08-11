const { GetActiveLanguageManager } = require("managers");
const { z } = require("zod");

const LocalizationMcpController = require("../../LocalizationServiceMcpController");

class GetActiveLanguageMcpController extends LocalizationMcpController {
  constructor(params) {
    super("getActiveLanguage", "getactivelanguage", params);
    this.dataName = "activeLanguage";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetActiveLanguageManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        activeLanguage: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            lang: z
              .string()
              .max(255)
              .describe(
                "Language code (e.g., 'en', 'tr'). Must be unique in system.",
              ),
            displayLabel: z
              .string()
              .max(255)
              .describe(
                "Human-readable label for the language (e.g., 'English', 'Türkçe').",
              ),
            isDefault: z
              .boolean()
              .describe(
                "Indicates if this is the default language for new users.",
              ),
            enabled: z
              .boolean()
              .describe(
                "If true, the language is available for users to select.",
              ),
            note: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Optional note about the language entry."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "List of available/enabled language codes with display label. For selection at registration/profile and BFF validation.",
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
      activeLanguageId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that is queried",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "getActiveLanguage",
    description: "Get details of a language available for selection.",
    parameters: GetActiveLanguageMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getActiveLanguageMcpController = new GetActiveLanguageMcpController(
        mcpParams,
      );
      try {
        const result = await getActiveLanguageMcpController.processRequest();
        //return GetActiveLanguageMcpController.getOutputSchema().parse(result);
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
