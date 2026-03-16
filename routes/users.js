const express = require("express");
const User = require("../models/User");
const Book = require("../models/Book");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("name email bio avatarUrl createdAt");
    if (!user) return res.status(404).json({ error: "Not found" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.patch("/me", auth, async (req, res) => {
  try {
    const { name, bio, avatarUrl } = req.body;
    const update = {};
    if (name) update.name = name;
    if (bio != null) update.bio = bio;
    if (avatarUrl != null) update.avatarUrl = avatarUrl;

    const user = await User.findByIdAndUpdate(req.user.id, update, {
      new: true,
      runValidators: true,
      select: "name email bio avatarUrl createdAt",
    });

    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("name email bio avatarUrl");
    if (!user) return res.status(404).json({ error: "Not found" });

    const listings = await Book.find({ owner: user._id }).sort({ createdAt: -1 });

    return res.json({ user, listings });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
