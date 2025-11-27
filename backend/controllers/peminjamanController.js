const peminjamanModel = require("../models/peminjamanModel");
const bukuModel = require("../models/bukuModel");

const createPeminjaman = async (req, res) => {
  const { bukuIds } = req.body;
  try {
    const bukuValid = await bukuModel.find({ _id: { $in: bukuIds } });
    if (bukuValid.length !== bukuIds.length)
      return res
        .status(404)
        .json({ message: "Salah satu buku tidak ditemukan" });

    const peminjaman = await new peminjamanModel({
      peminjam: req.user._id,
      buku: bukuIds,
    });
    await Promise.all(
      bukuIds.map(async (id) => {
        await bukuModel.findByIdAndUpdate(id, { $inc: { stok: -1 } });
      })
    );

    await peminjaman.save();
    res.status(201).json({ success: true, peminjaman });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getPeminjaman = async (req, res) => {
  try {
    const allPeminjaman = await peminjamanModel.find({});

    if (!allPeminjaman)
      return res.status(404).json({ message: "Tidak Ada Peminjaman" });

    res.status(200).json({ success: true, allPeminjaman });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getPeminjamanById = async (req, res) => {
  try {
    const id = req.user._id;
    const peminjaman = await peminjamanModel.find({ peminjam: id });
    if (!peminjaman)
      return res.status(404).json({ message: "Tidak Ada Peminjaman kamu" });
    res.status(200).json({ success: true, peminjaman });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const updatePeminjaman = async (req, res) => {
  const { id } = req.params;
  const { status_peminjaman, tanggal_kembali } = req.body;

  try {
    const updated = await peminjamanModel.findByIdAndUpdate(
      id,
      { $set: { status_peminjaman, tanggal_kembali } },
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Peminjaman tidak ditemukan" });

    res.status(200).json({ success: true, updated });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

module.exports = {
  createPeminjaman,
  getPeminjaman,
  getPeminjamanById,
  updatePeminjaman,
};
