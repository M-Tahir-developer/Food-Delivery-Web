import Cart from "../models/Cart.js";
import Food from "../models/Food.js";


// 🟢 Add Item to Cart
export const addToCart = async (req, res) => {
  try {
    const { userId, foodId, quantity } = req.body;

    if (!userId || !foodId) {
      return res.status(400).json({
        message: "userId and foodId are required",
      });
    }

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).json({
        message: "Food not found",
      });
    }

    let cart = await Cart.findOne({ userId });

    // if cart not exist → create new
    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [{ foodId, quantity: quantity || 1 }],
      });
    } else {
      // check if item already exists
      const itemIndex = cart.items.findIndex(
        (item) => item.foodId.toString() === foodId
      );

      if (itemIndex > -1) {
        // increase quantity
        cart.items[itemIndex].quantity += quantity || 1;
      } else {
        cart.items.push({
          foodId,
          quantity: quantity || 1,
        });
      }

      await cart.save();
    }

    res.status(200).json({
      message: "Item added to cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate(
      "items.foodId"
    );

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};


export const removeItem = async (req, res) => {
  try {
    const { userId, foodId } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.foodId.toString() !== foodId
    );

    await cart.save();

    res.status(200).json({
      message: "Item removed",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const updateItem = async (req, res) => {
  try {
    const { userId, foodId, quantity } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (i) => i.foodId.toString() === foodId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    item.quantity = quantity;

    if (item.quantity <= 0) {
      cart.items = cart.items.filter(
        (i) => i.foodId.toString() !== foodId
      );
    }

    await cart.save();

    res.status(200).json({
      message: "Cart updated",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const increaseQty = async (req, res) => {
  try {
    const { userId, foodId } = req.body;

    const cart = await Cart.findOne({ userId });

    const item = cart.items.find(
      (i) => i.foodId.toString() === foodId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    item.quantity += 1;

    await cart.save();

    res.status(200).json({
      message: "Quantity increased",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const decreaseQty = async (req, res) => {
  try {
    const { userId, foodId } = req.body;

    const cart = await Cart.findOne({ userId });

    const item = cart.items.find(
      (i) => i.foodId.toString() === foodId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    item.quantity -= 1;

    if (item.quantity <= 0) {
      cart.items = cart.items.filter(
        (i) => i.foodId.toString() !== foodId
      );
    }

    await cart.save();

    res.status(200).json({
      message: "Quantity decreased",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};