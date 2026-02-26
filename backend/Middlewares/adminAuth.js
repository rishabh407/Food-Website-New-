// Middlewares/adminAuthenticate.js
import jwt from "jsonwebtoken";

const adminAuthenticate = (req, res, next) => {
  const token = req.cookies.admin_token; // ✅ FIXED

  if (!token) {
    return res.status(401).json({ message: "Admin not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Admin token expired" });
  }
};

export default adminAuthenticate;