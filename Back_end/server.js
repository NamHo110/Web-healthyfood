const express = require("express");
const cors = require("cors");

// IMPORT DB
const connectDB = require("./config/db");

// INIT APP
const app = express();

// ===== CONNECT DATABASE =====
connectDB();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// ===== ROUTES =====
app.use("/api/foods", require("./routes/foodRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

// ===== TEST ROUTE =====
app.get("/", (req, res) => {
  res.send("Restaurant API is running...");
});

// ===== HANDLE ERROR (OPTIONAL NHƯNG NÊN CÓ) =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// ===== START SERVER =====
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});