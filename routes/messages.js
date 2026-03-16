const express = require("express");
const Message = require("../models/Message");
const Book = require("../models/Book");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { toUserId, bookId, text } = req.body;
    if (!toUserId || !text) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let book = null;
    if (bookId) {
      book = await Book.findById(bookId);
      if (!book) return res.status(404).json({ error: "Book not found" });
    }

    const message = await Message.create({
      from: req.user.id,
      to: toUserId,
      book: book ? book._id : undefined,
      text,
    });

    return res.status(201).json(message);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const { withUser, bookId } = req.query;
    const filter = {
      $or: [{ from: req.user.id }, { to: req.user.id }],
    };

    if (withUser) {
      filter.$and = [{ $or: [{ from: withUser }, { to: withUser }] }];
    }

    if (bookId) {
      filter.book = bookId;
    }

    const messages = await Message.find(filter)
      .populate("from", "name email")
      .populate("to", "name email")
      .populate("book", "title")
      .sort({ createdAt: 1 });

    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
