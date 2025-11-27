const express = require("express");
const router = express.Router();
const { protectedRouteAdmin } = require("../middleware/authMiddlewareAdmin");
const { createBuku, getAllBuku } = require("../controllers/bukuController");

router.post("/", protectedRouteAdmin, createBuku);
router.get("/", getAllBuku);

module.exports = router;
