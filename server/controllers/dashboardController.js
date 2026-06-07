const Product = require("../models/Product");
const Order = require("../models/Order");
const VolunteerRequest = require("../models/VolunteerRequest");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    const totalVolunteers = await VolunteerRequest.countDocuments();

    const orders = await Order.find();

    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    res.json({
      totalProducts,
      totalOrders,
      totalVolunteers,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.getStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    res.json({
      totalProducts,
      totalOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};