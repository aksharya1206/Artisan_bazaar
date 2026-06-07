const Cart = require("../models/Cart");

exports.addToCart = async (req, res) => {
  try {
    const cartItem = await Cart.create(req.body);

    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getCart = async (req, res) => {
  try {
    const items = await Cart.find({
      customerId: req.params.customerId,
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateCart = async (req, res) => {
  try {
    const item = await Cart.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Removed from cart",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};