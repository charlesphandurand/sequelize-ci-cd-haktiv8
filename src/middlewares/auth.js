const { verifyToken } = require("../services/authService");

// cek header "Authorization: Bearer <token>", hasil decode disimpan di req.user
function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ status: 401, message: "Missing Bearer token" });
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      id: payload.sub,
      username: payload.username,
      role: payload.role,
    };

    console.log(req.user);
    next();
  } catch (error) {
    res.status(error.status || 401).json({ status: error.status || 401, message: error.message });
  }
}

// contoh: authorize("customer") atau authorize("admin", "customer")
function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 403,
        message: `Forbidden: requires role ${roles.join(" or ")}`,
      });
    }
    next();
  };
}

module.exports = {
  authenticate,
  authorize,
};
