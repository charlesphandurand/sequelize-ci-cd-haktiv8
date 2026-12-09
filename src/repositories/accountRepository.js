const model = require("../models");

const lockAccountById = async (id, { t }) => {
  return model.Account.findAll({
    attributes: [
      "id",
      "accountNumber",
      "balance",
      "status",
      "createdAt",
      "updatedAt",
    ],
    where: { id },
    lock: true,
    transaction: t,
  });
};

const findById = async (id, { t }) => {
  return model.Account.findOne({
    where: { id },
    transaction: t,
  });
};

const updateBalanceById = async (id, balance, { t }) => {
  return model.Account.update(
    { balance },
    {
      where: { id },
      transaction: t,
    },
  );
};

module.exports = {
  lockAccountById,
  findById,
  updateBalanceById,
};
