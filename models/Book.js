const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    imageUrl: { type: String, trim: true, default: "" },
    pdfUrl: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["available", "sold", "exchanged"], default: "available" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
