require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require("./routes/productRoutes");
const volunteerRequestRoutes = require("./routes/volunteerRequestRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl} - ${req.ip}`);
  next();
});

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bazaar-app';

console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("Ready State Before Connect =", mongoose.connection.readyState);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    console.log("Ready State After Connect =", mongoose.connection.readyState);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed");
    console.error(err);
  });
app.use('/api/auth', authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/requests", volunteerRequestRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/cart", cartRoutes);

app.get('/api/health', (req, res) => {
  res.json({ ok: true, mongoose_readyState: mongoose.connection.readyState });
});

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Artisan Bazaar API' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
