import express from "express";
import { adminLogin, adminLogout, getAdminMe, getAdminOrders, getAdminStats, markOrderDelivered } from "../Controllers/adminController.js";
import adminAuth from "../Middlewares/adminAuth.js";


const router = express.Router();

router.post("/login", adminLogin);
router.get("/me", adminAuth, getAdminMe);
router.post("/logout", adminLogout);
router.get("/stats", adminAuth, getAdminStats);
router.get("/orders", adminAuth, getAdminOrders);
router.put("/orders/:id/deliver", adminAuth, markOrderDelivered);
export default router;