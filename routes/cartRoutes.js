import express from "express";
import { addToCart, getCart, removeFromCart } from "../controllers/cartController.js";
import { requireAuth } from "../middleware/authMiddleware.js"; 

const router = express.Router();

router.use(requireAuth);

router.post("/add", addToCart);
router.get("/", getCart);  
router.delete("/remove/:productId", removeFromCart);

export default router;