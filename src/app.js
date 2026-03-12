const express = require("express");
const dotenv = require("dotenv");
const helloRoutes = require("./routes/hello.routes");

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Day 1 Hello API",
  });
});

app.use("/api", helloRoutes);

module.exports = app;
