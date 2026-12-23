const express = require("express");
const path = require("path");

const app = express();

const distPath = path.join(__dirname, "dist");

app.use(express.static(distPath));

app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Frontend running on port ${PORT}`);
});
