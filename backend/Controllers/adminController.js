import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../Model/Admin.js";
import Orders from "../Model/Orders.js";
import User from "../Model/User.js";
import Product from "../Model/Product.js";

/* =========================
   ADMIN LOGIN
========================= */
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim(),
    });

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

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    res.status(200).json({ message: "Admin login successful" });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   ADMIN ME
========================= */
export const getAdminMe = async (req, res) => {
  res.status(200).json({ admin: req.admin });
};

/* =========================
   ADMIN LOGOUT
========================= */
export const adminLogout = (req, res) => {
  res.clearCookie("accessToken");
  res.status(200).json({ message: "Admin logged out" });
};

/* =========================
   ADMIN DASHBOARD STATS
   (Supports month filter)
========================= */
export const getAdminStats = async (req, res) => {
  try {
    const { month } = req.query; // YYYY-MM
    let dateFilter = {};

    if (month) {
      const start = new Date(`${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);

      dateFilter = {
        createdAt: {
          $gte: start,
          $lt: end,
        },
      };
    }

    const totalOrders = await Orders.countDocuments(dateFilter);
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();

    const revenueAgg = await Orders.aggregate([
      { $match: { ...dateFilter, orderStatus: "DELIVERED" } },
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
   ADMIN REVENUE CHART
   (For analytics)
========================= */
export const getRevenueChart = async (req, res) => {
  try {
    const { month } = req.query;
    let matchStage = { orderStatus: "DELIVERED" };

    if (month) {
      const start = new Date(`${month}-01`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);

      matchStage.createdAt = {
        $gte: start,
        $lt: end,
      };
    }

    const data = await Orders.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json(
      data.map((d) => ({
        date: d._id,
        revenue: d.revenue,
      }))
    );
  } catch (error) {
    console.error("Revenue chart error:", error);
    res.status(500).json({ message: "Failed to load revenue chart" });
  }
};

/* =========================
   ADMIN ORDERS
   (Supports month filter)
========================= */
export const getAdminOrders = async (req, res) => {
  try {
    const { status } = req.query;

    let filter = {};

    if (status && status !== "ALL") {
      filter.orderStatus = status;
    }

    const orders = await Orders.find(filter)
      .populate("user", "name email")
      .populate("items.product", "name") // 🔥 IMPORTANT
      .sort({ createdAt: -1 });

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Admin orders error:", error);
    res.status(500).json({
      message: "Failed to fetch admin orders",
    });
  }
};
/* =========================
   MARK ORDER DELIVERED
========================= */
export const markOrderDelivered = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Orders.findById(id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    // ❌ Prevent delivering cancelled order
    if (order.orderStatus === "CANCELLED") {
      return res.status(400).json({
        message: "Cannot deliver a cancelled order",
      });
    }

    // ❌ Prevent double delivery
    if (order.orderStatus === "DELIVERED") {
      return res.status(400).json({
        message: "Order already delivered",
      });
    }

    // ✅ Update safely
    order.orderStatus = "DELIVERED";
    order.paymentStatus = "PAID";
    order.deliveredAt = new Date();

    await order.save();

    res.status(200).json({
      message: "Order marked as delivered",
      order,
    });
  } catch (error) {
    console.error("Deliver order error:", error);
    res.status(500).json({
      message: "Failed to update order",
    });
  }
};