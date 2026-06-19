import Restaurant from "../models/Restaurant.js";

// Add Restaurant
export const addRestaurant = async (req, res) => {
  try {
    const { name, category } = req.body;

    if (!name || !category || !req.file) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const restaurant = await Restaurant.create({
      name,
      image: req.file.filename, // uploaded file
      category,
    });

    res.status(201).json({
      message: "Restaurant added successfully",
      restaurant,
    });
    console.log("BODY:", req.body);
console.log("FILE:", req.file);

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
    
  }
};

// Get All Restaurants
export const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({
      createdAt: -1,
    });

    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get Single Restaurant
export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(
      req.params.id
    );

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    res.status(200).json(restaurant);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Delete Restaurant
export const deleteRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

     console.log("DELETE ID:", id); // debug

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    await Restaurant.findByIdAndDelete(id);

    res.status(200).json({
      message: "Restaurant deleted successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found",
      });
    }

    res.json({
      message: "Restaurant updated successfully",
      restaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};