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


//  ===============================
//    GET SINGLE PRODUCT
//    Route: GET /product/:id

export const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // REMOVED: The 403 check for !product.isAvailable
    // We want the frontend to receive the product even if it's unavailable
    // so it can show the "Out of Stock" UI.

    res.status(200).json(product);
  } catch (error) {
    console.error("Get single product error:", error);
    res.status(500).json({ message: "Server error" });
  }
};