const mongoose = require("mongoose");

const peminjamSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "peminjam",
    },
    foto: {
      type: String,
      default:
        "https://i.pinimg.com/736x/c0/27/be/c027bec07c2dc08b9df60921dfd539bd.jpg",
    },
    status: {
      type: String,
      enum: ["Aktif", "Non Aktif"],
      default: "Aktif",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("peminjam", peminjamSchema);
