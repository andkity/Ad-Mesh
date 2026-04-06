const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./api/routes/users"));
app.use("/api/screens", require("./api/routes/screens"));
app.use("/api/bookings", require("./api/routes/bookings"));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`[ScreenVault API] Running on port ${PORT}`);
});

module.exports = app;
