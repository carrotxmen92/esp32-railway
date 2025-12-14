const express = require("express");
const app = express();

app.use(express.json());

let lastData = {};

app.post("/api/data", (req, res) => {
  console.log("📥 DATA:", req.body);
  lastData = req.body;
  res.status(200).send("OK");
});

app.get("/api/data", (req, res) => {
  res.json(lastData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("✅ SERVER RUNNING ON", PORT);
});