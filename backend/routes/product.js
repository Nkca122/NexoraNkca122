const express = require("express");
const productControllers = require("../controllers/product");

const router = express.Router();

productControllers.forEach((controller) => {
  router[controller.method](
    controller.route,
    ...controller.middlewares,
    controller.fn
  );
});

module.exports = router;
