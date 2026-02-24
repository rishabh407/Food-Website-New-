import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "../Model/Admin.js";
dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const exists = await Admin.findOne({ email: "admin@gmail.com" });
    if (exists) {
      console.log("❌ Admin already exists");
      process.exit(0);
    }

    await Admin.create({
      email: "admin@gmail.com",
      password: "Admin@123",
    });

    console.log("✅ Admin created successfully");
    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to create admin:", error);
    process.exit(1);
  }
};

createAdmin();