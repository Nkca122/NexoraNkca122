const express = require("express");
const cartControllers = require("../controllers/cart");

const router = express.Router();

cartControllers.forEach((controller) => {
  router[controller.method](
    controller.route,
    ...controller.middlewares,
    controller.fn
  );
});

module.exports = router;
