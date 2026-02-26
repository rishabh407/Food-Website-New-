import express from "express";


import { createProduct, deleteProduct, getAllProducts, toggleAvailability, toggleBestSeller, updateProduct } from "../Controllers/adminProductController.js";
import isAdmin from "../Middlewares/isAdmin.js";
import adminAuthenticate from "../Middlewares/adminAuth.js";

const router = express.Router();

router.get("/products", adminAuthenticate, isAdmin, getAllProducts);

router.post("/products", adminAuthenticate, isAdmin, createProduct);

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

router.put(
  "/products/:id",
  adminAuthenticate,
  isAdmin,
  updateProduct
);
export default router;