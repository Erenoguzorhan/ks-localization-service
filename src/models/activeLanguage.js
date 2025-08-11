const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//List of available/enabled language codes with display label. For selection at registration/profile and BFF validation.
const ActiveLanguage = sequelize.define(
  "activeLanguage",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    lang: {
      // Language code (e.g., 'en', 'tr'). Must be unique in system.
      type: DataTypes.STRING,
      allowNull: false,
    },
    displayLabel: {
      // Human-readable label for the language (e.g., 'English', 'Türkçe').
      type: DataTypes.STRING,
      allowNull: false,
    },
    isDefault: {
      // Indicates if this is the default language for new users.
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    enabled: {
      // If true, the language is available for users to select.
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    note: {
      // Optional note about the language entry.
      type: DataTypes.STRING,
      allowNull: true,
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: true,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["lang"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = ActiveLanguage;
