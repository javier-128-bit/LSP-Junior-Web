const express = require("express");
const router = express.Router();
const { protectedRouteAdmin } = require("../middleware/authMiddlewareAdmin");
const {
  protectedRoutePeminjam,
} = require("../middleware/authMiddlewarePeminjam");
const {
  createPeminjaman,
  getPeminjaman,
  getPeminjamanById,
  updatePeminjaman,
} = require("../controllers/peminjamanController");

router.post("/", protectedRoutePeminjam, createPeminjaman);
router.get("/", protectedRouteAdmin, getPeminjaman);
router.get("/id", protectedRoutePeminjam, getPeminjamanById);
router.patch("/:id", protectedRouteAdmin, updatePeminjaman);

module.exports = router;
