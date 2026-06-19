import Food from "../models/Food.js";
import Restaurant from "../models/Restaurant.js";


// ➕ Add Food
// export const addFood = async (req, res) => {
//   try {
//     const { name, price, image, restaurantId } = req.body;

//     if (!name || !price || !image || !restaurantId) {
//       return res.status(400).json({
//         message: "All fields are required",
//       });
//     }

//     const restaurant = await Restaurant.findById(restaurantId);

//     if (!restaurant) {
//       return res.status(404).json({
//         message: "Restaurant not found",
//       });
//     }

//     const food = await Food.create({
//       name,
//       price,
//       image,
//       restaurantId,
//     });

//     res.status(201).json({
//       message: "Food added successfully",
//       food,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// };

export const addFood = async (req, res) => {
  try {
    const { name, price, stock, restaurantId } = req.body;

    if (!name || !price || !stock || !restaurantId || !req.file) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const restaurant = await Restaurant.findById(restaurantId);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    const food = await Food.create({
      name,
      price,
      stock, // ✅ ADDED
      restaurantId,
      image: req.file.filename,
    });

    res.status(201).json({
      message: "Food added successfully",
      food,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};


// 🍕 Get All Foods
export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate(
      "restaurantId",
      "name category"
    );

    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};


// 🔍 Get Food By ID
export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate(
      "restaurantId",
      "name category"
    );

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    res.status(200).json(food);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};


// ✏️ Update Food
export const updateFood = async (req, res) => {
  try {
    const { name, price, stock, restaurantId } = req.body;

    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    // ✅ TEXT FIELDS UPDATE
    food.name = name || food.name;
    food.price = price || food.price;
    food.stock = stock ?? food.stock;
    food.restaurantId = restaurantId || food.restaurantId;

    // ✅ IMAGE UPDATE (LIKE ADD FOOD)
    if (req.file) {
      food.image = req.file.filename;
    }

    await food.save();

    res.status(200).json({
      message: "Food updated successfully",
      food,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// ❌ Delete Food
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    await food.deleteOne();

    res.status(200).json({
      message: "Food deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};


// 🍽️ Get Foods By Restaurant
export const getFoodsByRestaurant = async (req, res) => {
  try {
    const foods = await Food.find({
      restaurantId: req.params.id,
    }).populate("restaurantId", "name category");

    res.status(200).json(foods);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};