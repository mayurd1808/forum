import { Router } from "express";
import { body } from "express-validator";
import { createCategory, listCategories } from "../controllers/category.controller.js";
import { adminOnly, protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.get("/", listCategories);
router.post("/", protect, adminOnly, [body("name").trim().isLength({ min: 2, max: 60 })], validate, createCategory);

export default router;
