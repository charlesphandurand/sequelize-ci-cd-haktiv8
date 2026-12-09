const { getAllData } = require("../../services/customersServices");

module.exports = async (req, res) => {
  try {
    const dataResult = await getAllData();

    res.status(200).json(dataResult);
  } catch (error) {
    console.log(error);
  }
};
