import slugify from "slugify";
import { Post } from "../models/Post.js";
import { Category } from "../models/Category.js";
import { User } from "../models/User.js";
import { getPagination } from "../utils/pagination.js";

async function uniqueSlug(title) {
  const base = slugify(title, { lower: true, strict: true }).slice(0, 80) || "post";
  let slug = base;
  let index = 1;
  while (await Post.exists({ slug })) {
    slug = `${base}-${index++}`;
  }
  return slug;
}

export async function listPosts(req, res, next) {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const filter = { status: "published" };
    if (req.query.category) {
      const category = await Category.findOne({ slug: req.query.category });
      filter.category = category?._id || null;
    }
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }
    if (req.query.tag) {
      filter.tags = req.query.tag.toLowerCase();
    }

    const [posts, total] = await Promise.all([
      Post.find(filter)
        .populate("author", "name username avatar reputation")
        .populate("category", "name slug color")
        .sort({ pinned: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Post.countDocuments(filter)
    ]);

    res.json({ posts, page, pages: Math.ceil(total / limit), total });
  } catch (error) {
    next(error);
  }
}

export async function getPost(req, res, next) {
  try {
    const post = await Post.findOne({ slug: req.params.slug })
      .populate("author", "name username avatar reputation")
      .populate("category", "name slug color");
    if (!post || (post.status !== "published" && req.user?.role !== "admin")) {
      res.status(404);
      throw new Error("Post not found");
    }
    post.views += 1;
    await post.save();
    res.json({ post });
  } catch (error) {
    next(error);
  }
}

export async function createPost(req, res, next) {
  try {
    const { title, content, category, tags = "" } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : "";
    const post = await Post.create({
      title,
      content,
      category,
      image,
      tags: String(tags).split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean),
      author: req.user._id,
      slug: await uniqueSlug(title)
    });
    await Promise.all([
      Category.findByIdAndUpdate(category, { $inc: { postCount: 1 } }),
      User.findByIdAndUpdate(req.user._id, { $inc: { postCount: 1, reputation: 2 } })
    ]);
    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
}

export async function updatePost(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }
    if (!post.author.equals(req.user._id) && req.user.role !== "admin") {
      res.status(403);
      throw new Error("You cannot edit this post");
    }
    ["title", "content", "category", "status", "pinned"].forEach((field) => {
      if (req.body[field] !== undefined) post[field] = req.body[field];
    });
    if (req.body.tags !== undefined) {
      post.tags = String(req.body.tags).split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean);
    }
    if (req.file) post.image = `/uploads/${req.file.filename}`;
    await post.save();
    res.json({ post });
  } catch (error) {
    next(error);
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }
    if (!post.author.equals(req.user._id) && req.user.role !== "admin") {
      res.status(403);
      throw new Error("You cannot delete this post");
    }
    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    next(error);
  }
}

export async function toggleLike(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }
    const liked = post.likes.some((id) => id.equals(req.user._id));
    post.likes = liked ? post.likes.filter((id) => !id.equals(req.user._id)) : [...post.likes, req.user._id];
    await post.save();
    res.json({ liked: !liked, likes: post.likes.length });
  } catch (error) {
    next(error);
  }
}
