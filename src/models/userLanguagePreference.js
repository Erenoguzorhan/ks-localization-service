const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Represents the language preference of a user. Uniquely associated to a user; updated on profile or localization change.
const UserLanguagePreference = sequelize.define(
  "userLanguagePreference",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // Foreign key to auth.user table. Only one language preference per user.
      type: DataTypes.UUID,
      allowNull: false,
    },
    lang: {
      // Language code for user preference (e.g., 'en', 'tr'). Must match available system languages.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "en",
    },
    source: {
      // Origin of the language setting: user, admin, auto (system).
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "user",
    },
    lastChangedAt: {
      // Timestamp when the language preference was last updated.
      type: DataTypes.DATE,
      allowNull: false,
    },
    note: {
      // Optional note/comment regarding the preference record.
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
        fields: ["userId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = UserLanguagePreference;
