import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import addressRoutes from "./routes/addressRoutes.js"
import cartRoutes from "./routes/cartRoutes.js"
import foodRoutes from "./routes/foodRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import restaurantRoutes from "./routes/restaurantRoutes.js"
import getDashboardStats from "./routes/dashboardRoutes.js"


import dotenv from "dotenv";
dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api/address',addressRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/food',foodRoutes);
app.use('/api/order',orderRoutes);
app.use('/api/restaurant',restaurantRoutes);
app.use('/api/dashboard',getDashboardStats);
app.use("/uploads", express.static("uploads"));


connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});