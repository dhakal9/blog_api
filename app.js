const express = require("express");
const cors = require("cors");
const blogRoutes = require("./routes/blog.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/blogs", blogRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;
