const express = require("express");
const uploadRoutes = require("./routes/uploadRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use("/api", uploadRoutes);

app.use(errorMiddleware);

module.exports = app;