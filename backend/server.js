import express from "express";
import cors from "cors";
import UrlRoutes from "./Routes/UrlRoutes.js";
import ConnectDb from "./DatabaseConnectivity/Database.js";
import dotenv from "dotenv";
import { seedProducts } from "./seed/seedProducts.js";
import cookieParser from "cookie-parser";
import adminRoutes from "./Routes/adminRoutes.js";
import adminProductRoutes from "./Routes/adminProductRoutes.js";
import adminUserRoutes from "./Routes/adminUserRoutes.js";
import productRoutes from "./Routes/productRoutes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

/* ================= CORS ================= */
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

/* ================= BODY PARSERS ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* ================= STATIC UPLOADS ================= */
// Serve seeded images
app.use("/images", express.static("Images"));

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

/* ================= ROUTES ================= */
app.use("/admin", adminRoutes);
app.use("/admin", adminProductRoutes);
app.use("/admin", adminUserRoutes);
app.use("/", UrlRoutes);
app.use("/api/products", productRoutes);
/* ================= START SERVER ================= */
const startServer = async () => {
  try {
    await ConnectDb();

    // Optional seed (safe)
    await seedProducts();

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start", error.message);
    process.exit(1);
  }
};

startServer();