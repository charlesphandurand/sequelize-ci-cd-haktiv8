"use strict";
const bcrypt = require("bcryptjs");

// akun demo: password di-hash di sini karena bulkInsert/bulkUpdate tidak menjalankan hook model
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // kasih credential ke customer yang sudah ada (id 1 punya rekening 1 & 2)
    await queryInterface.bulkUpdate(
      "Customers",
      {
        username: "customer1",
        password: await bcrypt.hash("customer123", 10),
        role: "customer",
        updatedAt: now,
      },
      { id: 1 },
    );

    await queryInterface.bulkInsert("Customers", [
      {
        cif: "ADMIN-001",
        fullname: "Administrator",
        segment: "INTERNAL",
        branchId: 1,
        username: "admin",
        password: await bcrypt.hash("admin123", 10),
        role: "admin",
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("Customers", { username: "admin" });
    await queryInterface.bulkUpdate("Customers", { username: null, password: null, role: "customer" }, { id: 1 });
  },
};
