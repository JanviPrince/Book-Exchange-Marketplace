const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["exchange", "purchase"], required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    offeredPrice: { type: Number, min: 0 },
    message: { type: String, trim: true },
    status: { type: String, enum: ["pending", "accepted", "declined"], default: "pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);
