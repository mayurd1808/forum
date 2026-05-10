import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, maxlength: 60 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "", maxlength: 200 },
    color: { type: String, default: "#2563eb" },
    postCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Category = mongoose.model("Category", categorySchema);
