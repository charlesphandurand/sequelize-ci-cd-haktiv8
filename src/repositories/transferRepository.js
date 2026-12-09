const model = require("../models");

const insertTransfer = async (refNo, fromAccId, toAccId, amount, { transaction }) => {
  return model.Transfer.create(
    {
      refNumber: refNo,
      fromAccountId: fromAccId,
      toAccountId: toAccId,
      amount: amount,
    },
    { transaction },
  );
};

module.exports = {
  insertTransfer,
};
