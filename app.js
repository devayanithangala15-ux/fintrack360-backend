const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
require("dotenv").config();
const { connectMongo, connectPostgres, sequelize } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

app.get("/", (req, res) => res.send("FinTrack360 API Running 🚀"));

connectMongo();
connectPostgres();

sequelize.sync()
  .then(() => console.log("Sequelize models synced"))
  .catch(err => console.error("Sequelize sync error:", err));

module.exports = app;
