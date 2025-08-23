import express from "express";
import { placeOrder, getMyOrders } from "../controllers/orderController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);

router.post("/", placeOrder);
router.get("/", getMyOrders);

export default router;
