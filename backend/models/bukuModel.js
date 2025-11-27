const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    judul: {
      type: String,
      required: true,
    },
    tanggal_terbit: {
      type: Date,
      required: true,
    },
    penulis: {
      type: String,
      required: true,
    },
    penerbit: {
      type: String,
      required: true,
    },
    fotoBuku: {
      type: String,
    },
    stok: {
      type: Number,
      default: 10,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("buku", bookSchema);
