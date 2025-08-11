const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Audit/checks for i18n coverage in the system and compliance for required languages. Admin use only.
const LocalizationComplianceAudit = sequelize.define(
  "localizationComplianceAudit",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    checkDate: {
      // Date/time of the compliance audit.
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      // Status of the audit/compliance (pass, fail, incomplete).
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "incomplete",
    },
    missingKeys: {
      // List of missing translation keys or sections detected (if any).
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
    },
    note: {
      // Optional descriptive note.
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
    indexes: [],
  },
);

module.exports = LocalizationComplianceAudit;
