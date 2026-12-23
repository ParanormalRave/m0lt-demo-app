const express = require("express");

const app = express();
app.disable("x-powered-by");
app.get("/hello", (req, res) => {
  const name = req.query.name || "world";
  res.json({ message: `hello ${name}` });
});

module.exports = app;
