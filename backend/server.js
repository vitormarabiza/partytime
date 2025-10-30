// modules
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

// routes
const authRouter = require("./routes/authRoutes.js");
const userRouter = require("./routes/userRoutes.js");
const partyRouter = require("./routes/partyRoutes.js");

// middlewares
const verifyToken = require("./helpers/check-token");

// config
const dbName = "partytime";
const port = 3000;

const app = express();

app.use(cors())
app.use(express.json());
app.use(express.static('public'));
app.use("/api/auth", authRouter);
app.use("/api/user", verifyToken, userRouter);
app.use("/api/party", partyRouter);


mongoose.connect("mongodb://localhost/partytime");

const db = mongoose.connection;

db.on("error", (err) => {
  console.error("❌ Erro ao conectar ao MongoDB:", err);
});

db.once("open", () => {
  console.log("✅ Conectado ao MongoDB com sucesso!");
});

app.get("/", (req, res) => {
  res.json({ message: "Rota teste." });
});

app.listen(port, () => {
  console.log(`O backend está rodando na porta ${port}`);
});