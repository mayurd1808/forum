import { User } from "../models/User.js";
import { Post } from "../models/Post.js";
import { Comment } from "../models/Comment.js";

export async function dashboard(_req, res, next) {
  try {
    const [users, posts, comments, suspended, hiddenPosts] = await Promise.all([
      User.countDocuments(),
      Post.countDocuments(),
      Comment.countDocuments(),
      User.countDocuments({ status: "suspended" }),
      Post.countDocuments({ status: "hidden" })
    ]);
    res.json({ stats: { users, posts, comments, suspended, hiddenPosts } });
  } catch (error) {
    next(error);
  }
}

export async function listUsers(_req, res, next) {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (error) {
    next(error);
  }
}

export async function updateUserStatus(req, res, next) {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, role: req.body.role },
      { new: true, runValidators: true }
    ).select("-password");
    res.json({ user });
  } catch (error) {
    next(error);
  }
}

export async function moderatePost(req, res, next) {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, pinned: req.body.pinned },
      { new: true, runValidators: true }
    );
    res.json({ post });
  } catch (error) {
    next(error);
  }
}
