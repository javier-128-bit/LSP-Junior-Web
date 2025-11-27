const express = require("express");
const router = express.Router();
const { protectedRouteAdmin } = require("../middleware/authMiddlewareAdmin");
const {
  signup,
  login,
  logout,
  check,
} = require("../controllers/adminController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/check", protectedRouteAdmin, check);

module.exports = router;
