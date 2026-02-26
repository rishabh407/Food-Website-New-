import express from "express";
import { adminLogin, adminLogout, getAdminMe, getAdminOrders, getAdminStats, markOrderDelivered } from "../Controllers/adminController.js";
import { authenticate } from "../Middlewares/authenticatemiddleware.js";

const router = express.Router();
router.post("/login", adminLogin);
router.get("/me",authenticate, getAdminMe);
router.post("/logout", adminLogout);
router.get("/stats", authenticate, getAdminStats);
router.get("/orders", authenticate, getAdminOrders);
router.put("/orders/:id/deliver", authenticate, markOrderDelivered);
export default router;