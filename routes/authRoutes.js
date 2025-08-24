import express from "express";
import { register, login, me } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", requireAuth, me);
// Example protected route
router.get("/profile", requireAuth, (req, res) => {
  res.json(req.user);
});

export default router;
