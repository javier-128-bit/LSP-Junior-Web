const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const apiRouter = require("./routers/api");
const app = express();

app.use(cors({ origin: process.env.ORIGIN, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", apiRouter);
app.use(express.static("public"));
mongoose
  .connect(process.env.MONGODB)
  .then(() => console.log("Connect Ke database"))
  .catch((e) => console.log(e.message));

app.listen(process.env.PORT, () => {
  console.log(`Listen to Port http://localhost:${process.env.PORT}`);
});
