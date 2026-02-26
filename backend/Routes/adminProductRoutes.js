import express from "express";
import { createProduct, deleteProduct, getAllProducts, toggleAvailability, toggleBestSeller, updateProduct } from "../Controllers/adminProductController.js";
import isAdmin from "../Middlewares/isAdmin.js";
import upload from "../Middlewares/upload.js";
import { authenticate } from "../Middlewares/authenticatemiddleware.js";

const router = express.Router();

router.get("/products", authenticate, isAdmin, getAllProducts);

router.post(
  "/products",
  authenticate,
  isAdmin,
  upload.single("image"),
  createProduct
);

router.put(
  "/products/:id",
  authenticate,
  isAdmin,
  upload.single("image"),
  updateProduct
);

router.delete("/products/:id", authenticate, isAdmin, deleteProduct);

router.put(
  "/products/:id/toggle-availability",
  authenticate,
  isAdmin,
  toggleAvailability
);

router.put(
  "/products/:id/toggle-bestseller",
  authenticate,
  isAdmin,
  toggleBestSeller
);

export default router;