import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true, maxlength: 10000 },
    image: { type: String, default: "" },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    tags: [{ type: String, trim: true, lowercase: true }],
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    views: { type: Number, default: 0 },
    commentCount: { type: Number, default: 0 },
    status: { type: String, enum: ["published", "locked", "hidden"], default: "published" },
    pinned: { type: Boolean, default: false }
  },
  { timestamps: true }
);

postSchema.index({ title: "text", content: "text", tags: "text" });
postSchema.index({ createdAt: -1, pinned: -1 });

export const Post = mongoose.model("Post", postSchema);
