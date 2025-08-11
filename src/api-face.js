const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "ks - localization",
    brand: {
      name: "ks",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "localization",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "UserLanguagePreference",
        description:
          "Represents the language preference of a user. Uniquely associated to a user; updated on profile or localization change.",
        reference: {
          tableName: "userLanguagePreference",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "lang",
              type: "String",
            },

            {
              name: "source",
              type: "Enum",
            },

            {
              name: "lastChangedAt",
              type: "Date",
            },

            {
              name: "note",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/userlanguagepreferences/{userLanguagePreferenceId}",
            title: "getUserLanguagePreference",
            query: [],

            parameters: [
              {
                key: "userLanguagePreferenceId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/userlanguagepreferences",
            title: "createUserLanguagePreference",
            query: [],

            body: {
              type: "json",
              content: {
                userId: "ID",
                lang: "String",
                source: "Enum",
                lastChangedAt: "Date",
                note: "String",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/userlanguagepreferences/{userLanguagePreferenceId}",
            title: "updateUserLanguagePreference",
            query: [],

            body: {
              type: "json",
              content: {
                lang: "String",
                source: "Enum",
                lastChangedAt: "Date",
                note: "String",
              },
            },

            parameters: [
              {
                key: "userLanguagePreferenceId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/userlanguagepreferences/{userLanguagePreferenceId}",
            title: "deleteUserLanguagePreference",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "userLanguagePreferenceId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/userlanguagepreferences",
            title: "listUserLanguagePreferences",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "ActiveLanguage",
        description:
          "List of available/enabled language codes with display label. For selection at registration/profile and BFF validation.",
        reference: {
          tableName: "activeLanguage",
          properties: [
            {
              name: "lang",
              type: "String",
            },

            {
              name: "displayLabel",
              type: "String",
            },

            {
              name: "isDefault",
              type: "Boolean",
            },

            {
              name: "enabled",
              type: "Boolean",
            },

            {
              name: "note",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/activelanguages/{activeLanguageId}",
            title: "getActiveLanguage",
            query: [],

            parameters: [
              {
                key: "activeLanguageId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/activelanguages",
            title: "createActiveLanguage",
            query: [],

            body: {
              type: "json",
              content: {
                lang: "String",
                displayLabel: "String",
                isDefault: "Boolean",
                enabled: "Boolean",
                note: "String",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/activelanguages/{activeLanguageId}",
            title: "updateActiveLanguage",
            query: [],

            body: {
              type: "json",
              content: {
                displayLabel: "String",
                isDefault: "Boolean",
                enabled: "Boolean",
                note: "String",
              },
            },

            parameters: [
              {
                key: "activeLanguageId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/activelanguages/{activeLanguageId}",
            title: "deleteActiveLanguage",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "activeLanguageId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/activelanguages",
            title: "listActiveLanguages",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "LocalizationComplianceAudit",
        description:
          "Audit/checks for i18n coverage in the system and compliance for required languages. Admin use only.",
        reference: {
          tableName: "localizationComplianceAudit",
          properties: [
            {
              name: "checkDate",
              type: "Date",
            },

            {
              name: "status",
              type: "Enum",
            },

            {
              name: "missingKeys",
              type: "[String]",
            },

            {
              name: "note",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/localizationcomplianceaudits/{localizationComplianceAuditId}",
            title: "getLocalizationComplianceAudit",
            query: [],

            parameters: [
              {
                key: "localizationComplianceAuditId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/localizationcomplianceaudits",
            title: "createLocalizationComplianceAudit",
            query: [],

            body: {
              type: "json",
              content: {
                checkDate: "Date",
                status: "Enum",
                missingKeys: "String",
                note: "String",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/localizationcomplianceaudits/{localizationComplianceAuditId}",
            title: "updateLocalizationComplianceAudit",
            query: [],

            body: {
              type: "json",
              content: {
                status: "Enum",
                missingKeys: "String",
                note: "String",
              },
            },

            parameters: [
              {
                key: "localizationComplianceAuditId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/localizationcomplianceaudits/{localizationComplianceAuditId}",
            title: "deleteLocalizationComplianceAudit",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "localizationComplianceAuditId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/localizationcomplianceaudits",
            title: "listLocalizationComplianceAudits",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },
    ],
  };

  inject(app, config);
};
