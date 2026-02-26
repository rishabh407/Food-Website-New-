import Product from "../Model/Product.js";

/* ================= GET ALL PRODUCTS ================= */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

/* ================= TOGGLE AVAILABILITY ================= */
export const toggleAvailability = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    product.isAvailable = !product.isAvailable;
    await product.save();

    res.json({ success: true, isAvailable: product.isAvailable });
  } catch {
    res.status(500).json({ success: false });
  }
};

/* ================= TOGGLE BEST SELLER ================= */
export const toggleBestSeller = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    product.isBestSeller = !product.isBestSeller;
    await product.save();

    res.status(200).json({
      success: true,
      isBestSeller: product.isBestSeller,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

/* ================= DELETE PRODUCT ================= */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};

/* ================= CREATE PRODUCT ================= */
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      prepTime,
      isVegetarian,
      isBestSeller,
      pricing,
    } = req.body;

    const product = await Product.create({
      name,
      category,
      description,
      prepTime: Number(prepTime),
      isVegetarian: isVegetarian === "true",
      isBestSeller: isBestSeller === "true",
      pricing: JSON.parse(pricing),
      image_url: req.file ? `/uploads/${req.file.filename}` : "",
    });

    res.status(201).json({ success: true, product });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

/* ================= UPDATE PRODUCT ================= */
export const updateProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      prepTime,
      isVegetarian,
      isBestSeller,
      pricing,
    } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    product.name = name;
    product.category = category;
    product.description = description;
    product.prepTime = Number(prepTime);
    product.isVegetarian = isVegetarian === "true";
    product.isBestSeller = isBestSeller === "true";
    product.pricing = JSON.parse(pricing);

    if (req.file) {
      product.image_url = `/uploads/${req.file.filename}`;
    }

    await product.save();

    res.json({ success: true, product });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
};