import { Router } from "express";
import { body } from "express-validator";
import { getProfile, updateProfile, uploadAvatar } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.get("/:username", getProfile);
router.put("/me/profile", protect, [body("bio").optional().isLength({ max: 300 })], validate, updateProfile);
router.post("/me/avatar", protect, upload.single("avatar"), uploadAvatar);

export default router;
