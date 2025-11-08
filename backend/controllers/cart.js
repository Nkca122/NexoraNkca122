const Cart = require("../models/cart");
const Product = require("../models/product");
const ExpressError = require("../utils/error");
const getOrCreateCart = require("../utils/cart");
const mongoose = require("mongoose");
const { Schema } = mongoose;

const cartControllers = [
  {
    route: "/cart",
    method: "post",
    middlewares: [],
    fn: async (req, res, next) => {
      try {
        const { productId, qty } = req.body;

        if (!productId || !qty) {
          return next(
            new ExpressError(400, "Missing productId or qty in request body")
          );
        }

        if (!mongoose.Types.ObjectId.isValid(productId)) {
          return next(
            new ExpressError(
              400,
              "Invalid productId. Please verify whether this product exists or not"
            )
          );
        }

        const product = await Product.findById(productId);
        if (!product) {
          return next(new ExpressError(404, "Product does not exist"));
        }

        const cart = await getOrCreateCart();

        // If product already in cart, increment qty
        const existing = cart.items.find(
          (it) => it.product.toString() === productId
        );
        if (existing) {
          existing.qty += Number(qty);
        } else {
          cart.items.push({ product: product._id, qty: Number(qty) });
        }

        cart.updatedAt = Date.now();
        await cart.save();

        await cart.populate("items.product");
        res.status(201).json({ cart });
      } catch (err) {
        next(err);
      }
    },
  },

  {
    route: "/cart/:id",
    method: "delete",
    middlewares: [],
    fn: async (req, res, next) => {
      try {
        const itemId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(itemId)) {
          return next(new ExpressError(400, "Invalid cart item ID"));
        }

        const cart = await Cart.findOne();
        if (!cart) {
          return next(new ExpressError(404, "Cart not found"));
        }

        const before = cart.items.length;
        cart.items = cart.items.filter(
          (it) => it._id.toString() != itemId && it.product.toString() != itemId
        );

        if (cart.items.length === before) {
          return next(new ExpressError(404, "Cart item not found"));
        }

        cart.updatedAt = Date.now();
        await cart.save();
        await cart.populate("items.product");

        res.json({ cart });
      } catch (err) {
        next(err);
      }
    },
  },

  {
    route: "/cart",
    method: "get",
    middlewares: [],
    fn: async (req, res, next) => {
      try {
        const cart = await Cart.findOne().populate("items.product").lean();

        if (!cart) {
          return res.json({ cart: { items: [], total: 0 } });
        }

        const items = cart.items.map((it) => {
          const product = it.product;
          const price = product?.price ? Number(product.price) : 0;
          const qty = Number(it.qty || 0);
          const subtotal = Number((price * qty).toFixed(2));

          return {
            _id: it._id,
            product: {
              _id: product?._id,
              name: product?.name,
              price,
              description: product?.description,
              image: product?.image,
            },
            qty,
            subtotal,
          };
        });

        const total = Number(
          items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
        );

        res.json({ cart: { items, total } });
      } catch (err) {
        next(err);
      }
    },
  },

  {
    route: "/checkout",
    method: "post",
    middlewares: [],
    fn: async (req, res, next) => {
      try {
        // Accept either provided cartItems (array of { productId, qty }) OR use server cart
        const { cartItems } = req.body;

        let itemsDetailed = [];

        if (Array.isArray(cartItems) && cartItems?.length > 0) {
          // Validate and compute
          for (const ci of cartItems) {
            if (!ci.productId || !ci.qty)
              return next(new ExpressError(400, "Invalid products in cart"));
            if (!mongoose.Types.ObjectId.isValid(ci.productId))
              return next(new ExpressError(400, "Invalid products in cart"));
            const product = await Product.findById(ci.productId);
            if (!product)
              return next(
                new ExpressError(404, `Product ${ci.productId} not found`)
              );

            const price = Number(product.price);
            const qty = Number(ci.qty);
            itemsDetailed.push({
              product: { _id: product._id, name: product.name, price },
              qty,
              subtotal: Number((price * qty).toFixed(2)),
            });
          }
        } else {
          const cart = await Cart.findOne().populate("items.product").lean();
          if (!cart || !cart.items.length)
            return next(new ExpressError(400, "Empty Cart"));
          for (const it of cart.items) {
            const product = it.product;
            const price = product && product.price ? Number(product.price) : 0;
            const qty = Number(it.qty || 0);
            itemsDetailed.push({
              product: { _id: product?._id, name: product?.name, price },
              qty,
              subtotal: Number((price * qty).toFixed(2)),
            });
          }
        }

        const total = Number(
          itemsDetailed.reduce((s, i) => s + i.subtotal, 0).toFixed(2)
        );
        const receipt = {
          id: new mongoose.Types.ObjectId().toString(),
          items: itemsDetailed,
          total,
          timestamp: new Date().toISOString(),
        };

        res.json({ receipt });
      } catch (err) {
        next(err);
      }
    },
  },
];

module.exports = cartControllers;
