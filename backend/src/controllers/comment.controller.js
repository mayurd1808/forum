import { Comment } from "../models/Comment.js";
import { Post } from "../models/Post.js";
import { User } from "../models/User.js";

export async function listComments(req, res, next) {
  try {
    const comments = await Comment.find({ post: req.params.postId, status: "published" })
      .populate("author", "name username avatar reputation")
      .sort({ createdAt: 1 });
    res.json({ comments });
  } catch (error) {
    next(error);
  }
}

export async function createComment(req, res, next) {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post || post.status !== "published") {
      res.status(404);
      throw new Error("Post not found");
    }
    const comment = await Comment.create({
      content: req.body.content,
      parent: req.body.parent || null,
      post: post._id,
      author: req.user._id
    });
    post.commentCount += 1;
    await Promise.all([
      post.save(),
      User.findByIdAndUpdate(req.user._id, { $inc: { commentCount: 1, reputation: 1 } })
    ]);
    await comment.populate("author", "name username avatar reputation");
    res.status(201).json({ comment });
  } catch (error) {
    next(error);
  }
}

export async function deleteComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }
    if (!comment.author.equals(req.user._id) && req.user.role !== "admin") {
      res.status(403);
      throw new Error("You cannot delete this comment");
    }
    comment.status = "hidden";
    await comment.save();
    res.json({ message: "Comment hidden" });
  } catch (error) {
    next(error);
  }
}

export async function toggleCommentLike(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }
    const liked = comment.likes.some((id) => id.equals(req.user._id));
    comment.likes = liked ? comment.likes.filter((id) => !id.equals(req.user._id)) : [...comment.likes, req.user._id];
    await comment.save();
    res.json({ liked: !liked, likes: comment.likes.length });
  } catch (error) {
    next(error);
  }
}
