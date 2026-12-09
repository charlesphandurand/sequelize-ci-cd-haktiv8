const { transferTransaction } = require("../services/transactionServices");

async function handleTransfer(req, res) {
  try {
    let payload = {
      receiverId: req.body.receiverId,
      senderId: req.body.senderId,
      amount: req.body.amount,
    };

    const handleTransferTransaction = await transferTransaction(payload);

    res
      .status(handleTransferTransaction.status)
      .json(handleTransferTransaction);
  } catch (error) {
    console.log(error);
    res
      .status(error.status || 500)
      .json({ status: error.status || 500, message: error.message });
  }
}

module.exports = {
  handleTransfer,
};
