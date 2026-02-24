import express from "express";
import { adminLogin, adminLogout, getAdminMe } from "../Controllers/adminController.js";
import adminAuth from "../Middlewares/adminAuth.js";


const router = express.Router();

router.post("/login", adminLogin);
router.get("/me", adminAuth, getAdminMe);
router.post("/logout", adminLogout);

export default router;