const peminjamModel = require("../models/peminjamModel");
const bcrypt = require("bcrypt");
const { generateToken } = require("../lib/generateToken");

const signup = async (req, res) => {
  const { nama, username, password } = req.body;

  try {
    const UsernameAda = await peminjamModel.findOne({ username });
    if (UsernameAda)
      return res.status(400).json({ message: "Username Sudah Terdaftar" });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await new peminjamModel({
      nama,
      username,
      password: hashedPassword,
      foto: "https://i.pinimg.com/736x/c0/27/be/c027bec07c2dc08b9df60921dfd539bd.jpg",
    });

    await newUser.save();
    generateToken(newUser._id, newUser.role, res);

    return res
      .status(201)
      .json({ nama: newUser.nama, username: newUser.username });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await peminjamModel.findOne({ username });
    if (!user) return res.status(400).json({ message: "Ga Valid" });
    const cocok = await bcrypt.compare(password, user.password);
    if (!cocok) return res.status(400).json({ message: "Ga Valid" });
    generateToken(user._id, user.role, res);
    return res.status(201).json({ nama: user.nama, username: user.username });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const logout = async (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 });
    return res.status(200).json({ message: "Berhasil Logout" });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const check = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

module.exports = { signup, login, logout, check };
