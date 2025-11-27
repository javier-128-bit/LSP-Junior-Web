const bukuModel = require("../models/bukuModel");

const createBuku = async (req, res) => {
  const { judul, tanggal_terbit, penulis, penerbit, fotoBuku } = req.body;
  try {
    const newBuku = await new bukuModel({
      judul,
      tanggal_terbit,
      penulis,
      penerbit,
      fotoBuku,
    });
    newBuku.save();
    return res.status(500).json({ newBuku });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getAllBuku = async (req, res) => {
  try {
    const allBuku = await bukuModel.find({});
    if (!allBuku)
      return res.status(404).json({ message: "Tidak Ada Peminjaman" });
    res.status(200).json({ success: true, allBuku });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

module.exports = { createBuku, getAllBuku };
