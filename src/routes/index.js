const express = require("express");
const routes = express.Router();

// const customerControllers = require("../controllers/cutomersControllers");
const transferControllers = require("../controllers/transferControllers");
const authControllers = require("../controllers/authController");

const { authenticate, authorize } = require("../middlewares/auth");

routes.post("/auth/token", require("../controllers/authController").handleGenerateToken);

routes.use("/customers", require("../controllers/customer"));

// routes.get("/customers", customerControllers.getAllDataCustomers);
// routes.get("/customers/:id", customerControllers.getDataById);

// routes.post("/transfer", transferControllers.handleTransfer);

routes.post("/transfer", authenticate, authorize("customer"), transferControllers.handleTransfer);

module.exports = routes;
