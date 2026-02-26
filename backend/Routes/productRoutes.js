import express from "express";
import { getAllCategories } from "../Controllers/productController.js";

const router = express.Router();
router.get("/categories", getAllCategories);
export default router;