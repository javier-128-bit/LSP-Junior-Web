const mongoose = require("mongoose");

const peminjamanSchema = new mongoose.Schema(
  {
    peminjam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "peminjam",
      required: true,
    },
    buku: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "buku",
        required: true,
      },
    ],
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "admin",
    },
    tanggal_pesan: {
      type: Date,
      default: Date.now,
    },

    tanggal_ambil: {
      type: Date,
      default: () => {
        const now = new Date();
        now.setDate(now.getDate() + 1);
        return now;
      },
    },

    tanggal_wajibKembali: {
      type: Date,
      default: () => {
        const now = new Date();
        now.setDate(now.getDate() + 7);
        return now;
      },
    },

    tanggal_kembali: {
      type: Date,
    },

    status_peminjaman: {
      type: String,
      enum: ["diproses", "disetujui", "ditolak", "selesai"],
      default: "diproses",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("peminjaman", peminjamanSchema);
