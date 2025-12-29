const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const reportRoutes = require("./routes/reports");
const vitalRoutes = require("./routes/vitals");
const shareRoutes = require("./routes/share"); // ✅ ONLY ONCE

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/vitals", vitalRoutes);
app.use("/api/share", shareRoutes); // ✅ route usage

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
