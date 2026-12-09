"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Branch extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Branch.hasMany(models.Customer, {
        foreignKey: "branchId",
      });
    }
  }
  Branch.init(
    {
      code: DataTypes.STRING,
      name: DataTypes.STRING,
      address: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Branch",
      tableName: "Branches",
      quoteIdentifiers: true,
    },
  );
  return Branch;
};
