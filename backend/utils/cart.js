const Cart = require("../models/cart");

const getOrCreateCart = async () => {
  let cart = await Cart.findOne();
  if (!cart) {
    cart = new Cart({ items: [] });
    await cart.save();
  }
  return cart;
};

module.exports = getOrCreateCart;
