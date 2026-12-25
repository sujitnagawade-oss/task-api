const express = require("express");
const { notFound, errorHandler } = require("./errors");
const { login } = require("./auth");

const app = express();

app.use(express.json());
app.use("/tasks", require("./routes/tasks"));
app.post("/login", login);
app.use(notFound);
app.use(errorHandler);

module.exports = app;