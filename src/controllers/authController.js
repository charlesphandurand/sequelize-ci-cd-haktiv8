const { generateToken } = require("../services/authService");

async function handleGenerateToken(req, res) {
  try {
    const result = await generateToken({
      username: req.body?.username,
      password: req.body?.password,
    });

    res.status(result.status).json(result);
  } catch (error) {
    console.log(error);
    res.status(error.status || 500).json({ status: error.status || 500, message: error.message });
  }
}

module.exports = {
  handleGenerateToken,
};
