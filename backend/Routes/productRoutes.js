import express from "express";
import { getAllCategories, getSingleProduct } from "../Controllers/productController.js";

const router = express.Router();
router.get("/categories", getAllCategories);
router.get("/:id", getSingleProduct);

export default router;