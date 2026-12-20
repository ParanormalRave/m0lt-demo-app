const express = require("express");

const app = express();

app.get("/hello", (req, res) => {
  const name = req.param("name") || "world";
  res.json({ message: `hello ${name}` });
});

module.exports = app;
