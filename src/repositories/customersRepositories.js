const { connectPool } = require("../db/config/db");
const model = require("../models");

async function findAll() {
  try {
    // SELECT id, cif, fullname, segment FROM Customers
    const dataResult = await model.Customer.findAll({
      attributes: ["id", "cif", "fullname", "segment"],
    });

    return dataResult;
  } catch (error) {
    console.log(error);
  }
}

async function findById(id) {
  try {
    const result = await model.Customer.findOne({
      attributes: ["id", "cif", "fullname", "segment"],
      where: {
        id: id,
      },
    });

    return result;
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
  findAll,
  findById,
};
