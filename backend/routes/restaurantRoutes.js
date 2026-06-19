import upload from "../middleware/upload.js";
import express from "express";

import {
  addRestaurant,
  getRestaurants,
  getRestaurantById,
  deleteRestaurant,
  updateRestaurant,
} from "../controller/restaruantController.js";

const router = express.Router();

// Add Restaurant

router.post("/add", upload.single("image"), addRestaurant);

// Get All Restaurants
router.get("/get", getRestaurants);

// Get Single Restaurant
router.get("/getById/:id", getRestaurantById);

// Delete Restaurant
router.delete("/delete/:id", deleteRestaurant);

router.put("/update/:id", updateRestaurant);


export default router;