const Product = require("../models/product");

const productControllers = [
  {
    route: "/products",
    method: "get",
    middlewares: [],
    fn: async (req, res, next) => {
      try {
        const products = await Product.find().lean();
        return res.json({
          products,
        });
      } catch (err) {
        return next(err);
      }
    },
  },
];

module.exports = productControllers;
