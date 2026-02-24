import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../Model/Admin.js";
import Orders from "../Model/Orders.js";
import User from "../Model/User.js";
import Product from "../Model/Product.js";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.json({ message: "Admin login successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAdminMe = async (req, res) => {
  res.json({ admin: req.admin });
};

export const adminLogout = (req, res) => {
  res.clearCookie("admin_token");
  res.json({ message: "Admin logged out" });
};
/* =========================
   ADMIN DASHBOARD STATS
========================= */
export const getAdminStats = async (req, res) => {
  try {
    const totalOrders = await Orders.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();

    // Revenue from DELIVERED orders only
    const revenueAgg = await Orders.aggregate([
      { $match: { orderStatus: "DELIVERED" } },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalRevenue = revenueAgg[0]?.total || 0;

    res.status(200).json({
      totalRevenue,
      totalOrders,
      totalUsers,
      totalProducts,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({ message: "Failed to fetch admin stats" });
  }
};

/* =========================
   RECENT ORDERS (ADMIN)
========================= */
export const getAdminOrders = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 5;

    const orders = await Orders.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(limit);

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Admin orders error:", error);
    res.status(500).json({ message: "Failed to fetch admin orders" });
  }
};

export const markOrderDelivered = async (req, res) => {
  try {
    const order = await Orders.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Update both statuses
    order.orderStatus = "DELIVERED";
    order.paymentStatus = "PAID";

    await order.save();

    res.status(200).json({
      message: "Order marked as delivered and payment completed",
    });
  } catch (error) {
    console.error("Deliver order error:", error);
    res.status(500).json({ message: "Failed to update order" });
  }
};