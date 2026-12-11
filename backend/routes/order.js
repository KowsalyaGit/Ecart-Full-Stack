import express from "express";
import { createOrder, getOrders, getAllOrders, updateOrderStatus } from "../controller/orderController.js";
import { isAuthenticatedUser, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/order", isAuthenticatedUser, createOrder);
router.get("/orders", isAuthenticatedUser, getOrders);
router.get("/admin/orders", isAuthenticatedUser, isAdmin, getAllOrders);
router.put("/admin/orders/:id", isAuthenticatedUser, isAdmin, updateOrderStatus);
router.get("/admin/dashboard", isAuthenticatedUser, isAdmin, (req, res) => {
    res.status(200).json({ success: true, message: "Welcome to the admin Dashboard" });
});

export default router;
