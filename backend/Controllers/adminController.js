import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../Model/Admin.js";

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