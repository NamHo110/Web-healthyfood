const express = require("express");
const router = express.Router();

const Review = require("../models/Review");


// ===== CREATE REVIEW =====
router.post("/", async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== GET ALL REVIEWS =====
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("userId")
      .populate("foodId");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== GET REVIEWS BY FOOD =====
router.get("/food/:foodId", async (req, res) => {
  try {
    const reviews = await Review.find({ foodId: req.params.foodId })
      .populate("userId");

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== UPDATE REVIEW =====
router.put("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ===== DELETE REVIEW =====
router.delete("/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;