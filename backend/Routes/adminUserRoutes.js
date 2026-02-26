import express from "express";
import User from "../Model/User.js";
import adminAuthenticate from "../Middlewares/adminAuth.js";
import { authenticate } from "../Middlewares/authenticatemiddleware.js";

const router = express.Router();

/* ================= GET ALL USERS ================= */
// GET /admin/users?sort=newest | oldest
router.get("/users", authenticate, async (req, res) => {
  try {
    const sortOrder =
      req.query.sort === "oldest" ? 1 : -1;

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: sortOrder });

    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* ================= GET SINGLE USER ================= */
router.get("/users/:id", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user" });
  }
});

export default router;