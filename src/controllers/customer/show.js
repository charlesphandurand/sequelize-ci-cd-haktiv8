const { findId } = require("../../services/customersServices");

module.exports = async (req, res) => {
  const id = req.params.id;

  try {
    const dataId = await findId(id);

    res.status(200).json(dataId);
  } catch (error) {
    console.log(error);
  }
};
