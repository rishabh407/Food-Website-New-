import User from "../Model/User.js";
import Orders from "../Model/Orders.js";
export const orderdetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const { address, Items, totalsum } = req.body;

    // 1. Create the Order 
    // According to your error: your Orders Schema needs "name"
    const order = new Orders({
      user: userId,
      shippingAddress: {
        name: address.fullName || address.name, // Satisfies Orders Schema
        phone: address.phone,
        address: address.street, 
        city: address.city,
        pincode: address.pincode,
      },
      items: Items.map(item => ({
        product: item._id,
        image: item.image_url,
        size: item.size,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount: totalsum,
    });

    await order.save(); // This was the line failing in your logs

    // 2. Update the User's Saved Address
    const user = await User.findById(userId);

    if (user && !user.address) {
      // According to your previous schema: User Schema needs "fullName"
      user.address = {
        fullName: address.fullName || address.name, // Satisfies User Schema
        phone: address.phone,
        street: address.street,
        city: address.city,
        pincode: address.pincode,
      };
      
      await user.save();
      console.log("User profile address updated");
    }

    const updatedUser = await User.findById(userId).select("-password");

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
      user: updatedUser,
    });

  } catch (error) {
    console.error("Backend Error Detail:", error);
    res.status(500).json({ message: error.message });
  }
};
export const fetchTotalOrders = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware

    const totalOrders = await Orders.countDocuments({ user: userId });
    console.log(totalOrders);
    return res.status(200).json({
      success: true,
      totalOrders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch total orders",
    });
  }
};

export const fetchorderdetails = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware

    const orders = await Orders.find({ user: userId })
      .populate("items.product", "name image_url price")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Fetch order details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order details",
    });
  }
};
