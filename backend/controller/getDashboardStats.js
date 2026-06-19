import Food from "../models/Food.js";
import Order from "../models/Order.js";

export const getDashboardStats = async (req, res) => {
try {
const totalFoods = await Food.countDocuments();
console.log(totalFoods)

const totalOrders = await Order.countDocuments();

const revenueData = await Order.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: {
        $sum: "$totalAmount",
      },
    },
  },
]);

const totalRevenue =
  revenueData.length > 0
    ? revenueData[0].totalRevenue
    : 0;

res.json({
  totalFoods,
  totalOrders,
  totalRevenue,
});

} catch (error) {
res.status(500).json({
message: "Server error",
});
}
};