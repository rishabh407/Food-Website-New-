import Product from "../Model/Product.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      isVegetarian,
      isBestSeller,
      pricing,
      image_url,
      prepTime,
    } = req.body;

    const product = await Product.create({
      name,
      description,
      category,
      isVegetarian,
      isBestSeller,
      pricing,
      image_url,
      prepTime,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const toggleAvailability = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    product.isAvailable = !product.isAvailable;
    await product.save();

    res.status(200).json({
      success: true,
      message: "Availability updated",
      isAvailable: product.isAvailable,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update availability",
    });
  }
};

export const toggleBestSeller = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    product.isBestSeller = !product.isBestSeller;
    await product.save();

    res.status(200).json({
      success: true,
      message: "Best seller status updated",
      isBestSeller: product.isBestSeller,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update best seller status",
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        category: req.body.category,
        image_url: req.body.image_url,
        pricing: req.body.pricing,
        isVegetarian: req.body.isVegetarian,
        isBestSeller: req.body.isBestSeller,
      },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};