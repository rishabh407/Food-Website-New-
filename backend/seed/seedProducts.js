import ConnectDb from "../DatabaseConnectivity/Database.js";
import Product from "../Model/Product.js";
import Products from "./productsData.js";

export const seedProducts = async () => {
  try {
    // 1️⃣ Connect DB (safe to call once)
    await ConnectDb();

    // 2️⃣ Check if products already exist
    const count = await Product.countDocuments();

    if (count > 0) {
      console.log("ℹ️ Products already exist. Skipping seed.");
      return;
    }

    // 3️⃣ Insert only if empty
    await Product.insertMany(Products);

    console.log("✅ Products seeded into MongoDB successfully");
  } catch (error) {
    console.error("❌ Failed to seed products:", error.message);
  }
};