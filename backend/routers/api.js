const express = require("express");
const router = express.Router();
const peminjamRouter = require("./peminjamRoute");
const adminRouter = require("./adminRoute");
const bukuRouter = require("./bukuRoute");
const peminjamanRouter = require("./peminjamanRoute");

router.use("/authPeminjam", peminjamRouter);
router.use("/authAdmin", adminRouter);
router.use("/peminjaman", peminjamanRouter);
router.use("/buku", bukuRouter);

module.exports = router;
