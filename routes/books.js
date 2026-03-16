const express = require("express");
const fs = require("fs");
const multer = require("multer");
const path = require("path");
const Book = require("../models/Book");
const auth = require("../middleware/auth");

const router = express.Router();
const uploadDir = path.join(__dirname, "..", "uploads");

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || "");
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "image") {
      if (file.mimetype?.startsWith("image/")) return cb(null, true);
      return cb(new Error("Image must be a valid image file"));
    }

    if (file.fieldname === "pdf") {
      if (file.mimetype === "application/pdf") return cb(null, true);
      return cb(new Error("Attachment must be a PDF"));
    }

    return cb(new Error("Unsupported upload field"));
  },
});

const uploadBookFiles = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "pdf", maxCount: 1 },
]);

router.get("/", async (req, res) => {
  try {
    const { search, owner, status } = req.query;
    const filter = {};

    if (owner) filter.owner = owner;
    if (status) filter.status = status;

    if (search) {
      const pattern = new RegExp(search, "i");
      filter.$or = [{ title: pattern }, { author: pattern }];
    }

    const books = await Book.find(filter)
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    return res.json(books);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("owner", "name email");
    if (!book) return res.status(404).json({ error: "Not found" });
    return res.json(book);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.post("/", auth, (req, res, next) => {
  uploadBookFiles(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError || err.message) {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: "Upload failed" });
  });
}, async (req, res) => {
  try {
    const { title, author, price } = req.body;
    if (!title || !author || price == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice)) {
      return res.status(400).json({ error: "Invalid price" });
    }

    const imageFile = req.files?.image?.[0];
    const pdfFile = req.files?.pdf?.[0];
    const imageUrl = imageFile ? `/uploads/${imageFile.filename}` : "";
    const pdfUrl = pdfFile ? `/uploads/${pdfFile.filename}` : "";

    const book = await Book.create({
      title,
      author,
      price: parsedPrice,
      owner: req.user.id,
      imageUrl,
      pdfUrl,
    });

    return res.status(201).json(book);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Not found" });
    if (book.owner.toString() !== req.user.id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await book.deleteOne();
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
