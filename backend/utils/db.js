const MONGODB_URI = process.env.MONGODB_URI;
const mongoose = require("mongoose");
const getOrCreateCart = require("./cart");
const seedProducts = require("./product");

const connectDB = async () => {
  await mongoose
    .connect(MONGODB_URI)
    .then(async () => {
      await getOrCreateCart().then((cart) => console.log(`${cart} in use`));
      await seedProducts().then(() => console.log("DB initialized"));
    })
    .catch((err) => {
      console.error("MONGO ERROR:", err);
      process.exit(-1);
    });
};

module.exports = connectDB;
