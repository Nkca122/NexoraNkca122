// Environment Variables
require("dotenv").config();

// Requirements
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

// Setup
const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// utils
const connectDB = require("./utils/db");

// routers
const cartRouter = require("./routes/cart");
const productRouter = require("./routes/product");

// Routes

// Health
app.get("/", (req, res) =>
  res.send({ ok: true, service: "Vibe Mock E-Com API" })
);

app.use("/api", productRouter);
app.use("/api", cartRouter);

// Error Handling
app.use((err, req, res, next) => {
  const message = err.message || "Internal Server Error";
  const status = err.status || 500;

  return res.status(status).json({
    status: "ERR",
    name: err.name || "Server Error",
    message,
  });
});

app.listen(3000, async () => {
  await connectDB();
  console.log("Server Started at port 3000 !!!!");
});
