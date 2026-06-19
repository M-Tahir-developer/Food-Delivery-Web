import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, addressId, paymentMethod } = req.body;

    // ❌ WRONG: productId
    const cart = await Cart.findOne({ userId }).populate("items.foodId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;

    const orderItems = cart.items.map((item) => {
      const price = item.foodId.price;

      totalAmount += price * item.quantity;

      return {
        foodId: item.foodId._id,
        quantity: item.quantity,
        price,
      };
    });

    const order = await Order.create({
      userId,
      items: orderItems,
      addressId,
      totalAmount,
      paymentMethod: paymentMethod || "COD",
    });

    // clear cart
    cart.items = [];
    await cart.save();

    return res.status(201).json({
      message: "Order placed successfully",
      orderId: order._id,
    });

  } catch (error) {
    console.log("ORDER ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;
    await order.save();

    res.json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// 👤 Get orders of logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId })
      .populate("items.foodId")
      .populate("addressId")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// 🧑‍💼 Get ALL orders (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("items.foodId")
      .populate("addressId")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};