import express from "express";

import {
  addToCart,
  getCart,
  removeItem,
  updateItem,
  increaseQty,
  decreaseQty,
} from "../controller/cartController.js";

const router = express.Router();


// ➕ Add item to cart
router.get("/:userId", getCart);

router.post("/add", addToCart);



// ❌ Remove item from cart
router.post("/remove", removeItem);


// ✏️ Update item quantity directly
router.put("/update", updateItem);


// ➕ Increase quantity
router.post("/increase", increaseQty);


// ➖ Decrease quantity
router.post("/decrease", decreaseQty);


export default router;