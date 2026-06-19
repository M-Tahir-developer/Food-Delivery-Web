import express from "express";
import upload from "../middleware/upload.js";
import {
  addFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
  getFoodsByRestaurant,

} from "../controller/foodController.js";

const router = express.Router();

// Add Food
router.post("/add", upload.single("image"), addFood);

// Get All Foods
router.get("/", getFoods);

router.get("/getById/:id", getFoodById);
router.put("/update/:id", upload.single("image"), updateFood);
router.delete("/delete/:id", deleteFood);
router.get("/getByRestaurant/:id", getFoodsByRestaurant);

export default router;