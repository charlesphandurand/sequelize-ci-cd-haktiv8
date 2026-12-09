"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Account extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Account.belongsTo(models.Customer, {
        foreignKey: "customerId",
      });
      Account.hasMany(models.Transfer, {
        as: "outgoingTransfers",
        foreignKey: "fromAccountId",
      });
      Account.hasMany(models.Transfer, {
        as: "incomingTransfers",
        foreignKey: "toAccountId",
      });
    }
  }
  Account.init(
    {
      accountNumber: DataTypes.STRING,
      balance: DataTypes.NUMBER,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Account",
      tableName: "Accounts",
      quoteIdentifiers: true,
    },
  );
  return Account;
};
