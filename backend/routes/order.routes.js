
const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// POST: Place a new order
router.post("/", async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty.",
      });
    }

    if (!shippingAddress) {
      return res.status(400).json({
        message: "Delivery address is required.",
      });
    }

    const totalItems = items.reduce(
      (total, item) => total + Number(item.quantity),
      0
    );

    const totalAmount = items.reduce(
      (total, item) =>
        total + Number(item.price) * Number(item.quantity),
      0
    );

    const newOrder = new Order({
      items: items.map((item) => ({
        productId: String(item.id),
        title: item.title,
        image: item.image || "",
        price: Number(item.price),
        quantity: Number(item.quantity),
      })),
      shippingAddress,
      totalItems,
      totalAmount,
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order: savedOrder,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error placing order.",
      error: error.message,
    });
  }
});

// GET: Fetch all orders (for order history)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "Orders fetched successfully!",
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching orders.",
      error: error.message,
    });
  }
});

module.exports = router;
