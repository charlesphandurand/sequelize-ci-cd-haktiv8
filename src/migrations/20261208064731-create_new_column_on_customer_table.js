"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.addColumn("Customers", "username", {
      type: Sequelize.STRING(50),
      allowNull: true,
      unique: true,
    });
    await queryInterface.addColumn("Customers", "password", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("Customers", "role", {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "customer",
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.removeColumn("Customers", "role");
    await queryInterface.removeColumn("Customers", "password");
    await queryInterface.removeColumn("Customers", "username");
  },
};
