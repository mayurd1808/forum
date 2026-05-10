import { Router } from "express";
import { body } from "express-validator";
import {
  createPost,
  deletePost,
  getPost,
  listPosts,
  toggleLike,
  updatePost
} from "../controllers/post.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.get("/", listPosts);
router.get("/:slug", getPost);
router.post(
  "/",
  protect,
  upload.single("image"),
  [body("title").trim().isLength({ min: 5, max: 140 }), body("content").trim().isLength({ min: 10 }), body("category").isMongoId()],
  validate,
  createPost
);
router.put("/:id", protect, upload.single("image"), updatePost);
router.delete("/:id", protect, deletePost);
router.post("/:id/like", protect, toggleLike);

export default router;
