import { Router } from "express";
import { dashboard, listUsers, moderatePost, updateUserStatus } from "../controllers/admin.controller.js";
import { adminOnly, protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect, adminOnly);
router.get("/dashboard", dashboard);
router.get("/users", listUsers);
router.patch("/users/:id", updateUserStatus);
router.patch("/posts/:id", moderatePost);

export default router;
