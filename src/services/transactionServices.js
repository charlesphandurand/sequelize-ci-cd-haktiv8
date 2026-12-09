const { findById, lockAccountById, updateBalanceById } = require("../repositories/accountRepository");
const model = require("../models");
const { insertTransfer } = require("../repositories/transferRepository");
const { randomUUID } = require("crypto");

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function transferTransaction({ receiverId, senderId, amount }) {
  const t = await model.sequelize.transaction();
  try {
    // locking
    await Promise.all([lockAccountById(receiverId, { t }), lockAccountById(senderId, { t })]);

    // find account by id
    const [accountReceiver, accountSender] = await Promise.all([findById(receiverId, { t }), findById(senderId, { t })]);

    if (!accountReceiver || !accountSender) {
      throw httpError(404, "Account Not Found");
    }

    if (accountReceiver.status !== "ACTIVE" || accountSender.status !== "ACTIVE") {
      throw httpError(400, "Account status is INACTIVE");
    }

    const nominal = Number(amount);
    if (!Number.isFinite(nominal) || nominal <= 0) {
      throw httpError(400, "Invalid amount");
    }

    if (Number(accountSender.balance) < nominal) {
      throw httpError(400, "Insufficient balance");
    }

    const finalAmountReceiver = Number(accountReceiver.balance) + nominal;
    const finalAmountSender = Number(accountSender.balance) - nominal;

    // update balance
    await updateBalanceById(senderId, finalAmountSender, { t });
    await updateBalanceById(receiverId, finalAmountReceiver, { t });

    await insertTransfer(randomUUID(), accountSender.id, accountReceiver.id, nominal, { transaction: t });

    // commit
    await t.commit();

    const responseResult = {
      status: 201,
      data: "Successed Transfer",
    };

    return responseResult;
  } catch (error) {
    await t.rollback();
    throw error;
  }
}

module.exports = {
  transferTransaction,
};
