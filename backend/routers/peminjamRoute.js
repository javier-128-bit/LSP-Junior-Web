const express = require("express");
const router = express.Router();
const {
  protectedRoutePeminjam,
} = require("../middleware/authMiddlewarePeminjam");
const {
  signup,
  login,
  logout,
  check,
} = require("../controllers/peminjamController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/check", protectedRoutePeminjam, check);

module.exports = router;
