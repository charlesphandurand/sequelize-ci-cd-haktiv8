"use strict";
const { Model } = require("sequelize");
const bcrypt = require("bcryptjs");

const ROLES = ["customer", "admin"];
const SALT_ROUNDS = 10;

module.exports = (sequelize, DataTypes) => {
  class Customer extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Customer.belongsTo(models.Branch, {
        foreignKey: "branchId",
      });
      Customer.hasMany(models.Account, {
        foreignKey: "customerId",
      });
    }

    checkPassword(plainPassword) {
      if (!this.password) return Promise.resolve(false);
      return bcrypt.compare(plainPassword, this.password);
    }

    // jangan pernah kirim hash password ke response
    toJSON() {
      const values = { ...this.get() };
      delete values.password;
      return values;
    }
  }

  Customer.init(
    {
      cif: DataTypes.STRING,
      fullname: DataTypes.STRING,
      segment: DataTypes.STRING,
      branchId: DataTypes.NUMBER,
      username: {
        type: DataTypes.STRING(50),
        unique: true,
      },
      password: DataTypes.STRING,
      role: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "customer",
        validate: { isIn: [ROLES] },
      },
    },
    {
      sequelize,
      modelName: "Customer",
      // password tidak ikut di-SELECT kecuali pakai scope "withPassword"
      defaultScope: {
        attributes: { exclude: ["password"] },
      },
      scopes: {
        withPassword: { attributes: { include: ["password"] } },
        withOnlyCif: { attributes: { include: ["cif"] } },
      },
      hooks: {
        beforeSave: async (customer) => {
          if (customer.changed("password") && customer.password) {
            customer.password = await bcrypt.hash(customer.password, SALT_ROUNDS);
          }
        },
      },
    },
  );

  Customer.ROLES = ROLES;
  return Customer;
};
