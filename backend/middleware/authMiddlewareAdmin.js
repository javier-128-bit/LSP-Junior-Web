const jwt = require("jsonwebtoken");
const adminModel = require("../models/adminModel");

const protectedRouteAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) return res.status(401).json({ message: "No Token" });
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if (!decode) return res.status(401).json({ message: "No Decode" });
    const user = await adminModel.findById(decode.id).select("-password");
    if (!user) return res.status(401).json({ message: "No User" });
    if (user.role === "admin") {
      req.user = user;
      next();
    } else {
      return res.status(403).json({ message: "Anda Bukan Admin" });
    }
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

module.exports = { protectedRouteAdmin };
