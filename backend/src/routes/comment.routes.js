import { Router } from "express";
import { body } from "express-validator";
import { createComment, deleteComment, listComments, toggleCommentLike } from "../controllers/comment.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.get("/post/:postId", listComments);
router.post("/post/:postId", protect, [body("content").trim().isLength({ min: 2, max: 3000 })], validate, createComment);
router.delete("/:id", protect, deleteComment);
router.post("/:id/like", protect, toggleCommentLike);

export default router;
