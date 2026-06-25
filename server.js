
const express = require("express");
const cors = require("cors");
const path = require("path");
const { initDB } = require("./db");
const productRoutes = require("./routes/products");

const app = express();
app.use(cors());
app.use(express.json());

initDB();

app.use("/api/products", productRoutes);

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
