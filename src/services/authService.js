const jwt = require("jsonwebtoken");
const model = require("../models");

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function getSecretKey() {
  if (!JWT_SECRET) {
    throw httpError(500, "JWT_SECRET is not defined in the environment variables");
  }
  return JWT_SECRET;
}

async function generateToken({ username, password }) {
  if (!username || !password) {
    throw httpError(400, "Username and password are required");
  }

  const customer = await model.Customer.scope("withPassword").findOne({ where: { username } });
  if (!customer || !(await customer.checkPassword(password))) {
    throw httpError(401, "Invalid username or password");
  }

  const payload = {
    sub: customer.id,
    username: customer.username,
    role: customer.role,
  };
  const accessToken = jwt.sign(payload, getSecretKey(), { expiresIn: JWT_EXPIRES_IN });

  return {
    status: 200,
    data: {
      accessToken,
      tokenType: "Bearer",
      expiresIn: JWT_EXPIRES_IN,
      user: payload,
    },
  };
}

function verifyToken(token) {
  try {
    return jwt.verify(token, getSecretKey());
  } catch (error) {
    if (error.status) throw error;
    throw httpError(401, "Invalid or expired token");
  }
}

module.exports = {
  generateToken,
  verifyToken,
};
