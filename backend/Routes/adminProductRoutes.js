import express from "express";


import { createProduct, deleteProduct, getAllProducts, toggleAvailability, toggleBestSeller, updateProduct } from "../Controllers/adminProductController.js";
import isAdmin from "../Middlewares/isAdmin.js";
import adminAuthenticate from "../Middlewares/adminAuth.js";
import { authenticate } from "../Middlewares/authenticatemiddleware.js";
import upload from "../Middlewares/upload.js";

const router = express.Router();

router.get("/products", adminAuthenticate, isAdmin, getAllProducts);

router.post(
  "/products",
  adminAuthenticate,
  isAdmin,
  upload.single("image"),
  createProduct
);

router.put(
  "/products/:id",
  adminAuthenticate,
  isAdmin,
  upload.single("image"),
  updateProduct
);

router.delete("/products/:id", adminAuthenticate, isAdmin, deleteProduct);

router.put(
  "/products/:id/toggle-availability",
  adminAuthenticate,
  isAdmin,
  toggleAvailability
);

router.put(
  "/products/:id/toggle-bestseller",
  adminAuthenticate,
  isAdmin,
  toggleBestSeller
);

export default router;