const Wishlist = require("../models/Wishlist");

exports.addToWishlist = async (req, res) => {
  try {
    const wishlistItem = await Wishlist.create(req.body);

    res.status(201).json(wishlistItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({
      customerId: req.params.customerId,
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    await Wishlist.findByIdAndDelete(req.params.id);

    res.json({
      message: "Removed from wishlist",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};