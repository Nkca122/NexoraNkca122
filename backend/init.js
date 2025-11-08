require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");

async function initDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    const count = await Product.countDocuments();
    if (count > 0) {
      console.log("⚠️ Products already exist. Skipping seed.");
      return;
    }

    const sample = [
      {
        name: "Vibe Classic Cotton T-Shirt",
        price: 499,
        description:
          "Soft and breathable cotton tee perfect for daily wear and casual layering.",
        image:
          "https://media.istockphoto.com/id/488160041/photo/mens-shirt.jpg?s=612x612&w=0&k=20&c=xVZjKAUJecIpYc_fKRz_EB8HuRmXCOOPOtZ-ST6eFvQ=",
      },
      {
        name: "Vibe Adjustable Cap",
        price: 2499,
        description:
          "Lightweight cotton cap with adjustable strap — the perfect blend of comfort and style.",
        image:
          "https://colorfulstandard.com/cdn/shop/files/CS6010_Male_OrganicCottonCap-PacificBlue_2_d4c073c8-cdb4-4a44-8ce6-fe0063c919a0.jpg?crop=center&height=1200&v=1738230628&width=1200",
      },
      {
        name: "Vibe Sport Sneakers",
        price: 1299,
        description:
          "Lightweight sneakers built for comfort, durability, and modern street style.",
        image:
          "https://media.istockphoto.com/id/1688015574/photo/white-sneaker-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=gz8bGn7h_eaF4uJGJjdZYYhJDrrigHAygo2Vi8tZjH8=",
      },
      {
        name: "Vibe Essential Hoodie",
        price: 299,
        description:
          "Cozy fleece-lined hoodie for ultimate warmth and relaxed everyday wear.",
        image:
          "https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?ixlib=rb-4.1.0&fm=jpg&q=60&w=3000",
      },
      {
        name: "Vibe Explorer Backpack",
        price: 1799,
        description:
          "Durable and versatile backpack ideal for daily commutes, gym, or weekend trips.",
        image:
          "https://media.istockphoto.com/id/2167589456/photo/yellow-backpack-opened-isolated-on-white-school-bag-advertisement-design-knapsack-rucksack.jpg?s=612x612&w=0&k=20&c=5B7A5M35ZEcneBbRoLWkIpPcij1HKTdPtkXEm71MMKI=",
      },
    ];

    await Product.insertMany(sample);
    console.log("🌱 Seeded sample products successfully!");
  } catch (err) {
    console.error("❌ Error seeding products:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB connection closed.");
  }
}

module.exports = initDB
