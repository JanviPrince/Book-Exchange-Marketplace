const express = require("express");
const Request = require("../models/Request");
const Book = require("../models/Book");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { bookId, type, offeredPrice, message } = req.body;
    if (!bookId || !type) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });
    if (String(book.owner) === req.user.id) {
      return res.status(400).json({ error: "Cannot request your own book" });
    }

    const request = await Request.create({
      type,
      book: book._id,
      requester: req.user.id,
      owner: book.owner,
      offeredPrice: offeredPrice ?? undefined,
      message,
    });

    return res.status(201).json(request);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const scope = req.query.scope || "incoming";
    const filter = scope === "outgoing" ? { requester: req.user.id } : { owner: req.user.id };

    const requests = await Request.find(filter)
      .populate({
        path: "book",
        populate: { path: "owner", select: "name email" },
      })
      .populate("requester", "name email")
      .sort({ createdAt: -1 });

    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.patch("/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status || !["accepted", "declined"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const request = await Request.findById(req.params.id).populate("book");
    if (!request) return res.status(404).json({ error: "Request not found" });
    if (String(request.owner) !== req.user.id) {
      return res.status(403).json({ error: "Not allowed" });
    }

    request.status = status;
    await request.save();

    if (status === "accepted") {
      request.book.status = request.type === "purchase" ? "sold" : "exchanged";
      await request.book.save();
    }

    return res.json(request);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
