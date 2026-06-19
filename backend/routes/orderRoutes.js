import express from "express";

import {
  placeOrder,
  updateOrderStatus,
  getUserOrders,
  getAllOrders,
} from "../controller/orderController.js";

const router = express.Router();

// 🟢 Place Order
router.post("/place", placeOrder);

// 🔵 Update Order Status (Admin)
router.put("/status", updateOrderStatus);

// 👤 User orders
router.get("/user/:userId", getUserOrders);

// 🧑‍💼 Admin all orders
router.get("/all", getAllOrders);

export default router;