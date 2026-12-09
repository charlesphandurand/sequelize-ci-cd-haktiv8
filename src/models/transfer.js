"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Transfer extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Transfer.belongsTo(models.Account, {
        as: "fromAccount",
        foreignKey: "fromAccountId",
      });
      Transfer.belongsTo(models.Account, {
        as: "toAccount",
        foreignKey: "toAccountId",
      });
    }
  }
  Transfer.init(
    {
      refNumber: DataTypes.STRING,
      fromAccountId: DataTypes.NUMBER,
      toAccountId: DataTypes.NUMBER,
      amount: DataTypes.NUMBER,
    },
    {
      sequelize,
      modelName: "Transfer",
      tableName: "Transfers",
      quoteIdentifiers: true,
    },
  );
  return Transfer;
};
