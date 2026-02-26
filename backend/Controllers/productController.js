import Product from "../Model/Product.js";

/* ================= GET ALL UNIQUE CATEGORIES ================= */
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Product.distinct("category");

    res.status(200).json({
      categories,
    });
  } catch (error) {
    console.error("Category fetch error:", error);
    res.status(500).json({
      message: "Failed to fetch categories",
    });
  }
};