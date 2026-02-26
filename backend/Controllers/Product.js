import Product from "../Model/Product.js";

export const getallitemsdata=async(req,res)=>{
  const data=await Product.find();
  res.json(data);
}

export const categorywisedata = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Product.find({ category: id });

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch category products",
    });
  }
};
