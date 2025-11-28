import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 150,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1000,
      max: new Date().getFullYear(),
    },
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", BookSchema);
