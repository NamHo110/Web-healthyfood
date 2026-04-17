const express = require("express");
const router = express.Router();

const Order = require("../models/Order");


// ===== CREATE ORDER =====
router.post("/", async (req, res) => {
  try {
    const { userId, items } = req.body;

    // tính tổng tiền
    let totalPrice = 0;
    items.forEach(item => {
      totalPrice += item.price * item.quantity;
    });

    const order = new Order({
      userId,
      items,
      totalPrice
    });

    await order.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== GET ALL ORDERS =====
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId")
      .populate("items.foodId");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== GET ONE ORDER =====
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("userId")
      .populate("items.foodId");

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== DELETE ORDER =====
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;