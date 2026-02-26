import Product from "../Model/Product.js";
import Cart from "../Model/Cart.js";
const isProduction = process.env.NODE_ENV === "production";
export const additemtocart = async (req, res) => {
  try {
    const userId = req.user.id; //particular user
    const { productId, size } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
  
    const priceObj = product.pricing.find((p) => p.size === size);
    if (!priceObj) {
      return res.status(400).json({ message: "Invalid size" });
    }
   
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }
  
    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.size === size
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        product: productId,
        size,
        price: priceObj.price,
        quantity: 1
      });
    }

    await cart.save();

    res.json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Add to cart failed" });
  }
};

export const removeFromCart=async(req,res)=>{
   try{ 
  const userId=req.user.id; // persons user id .
     const { productId, size } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
   const priceObj = product.pricing.find((p) => p.size === size);
    if (!priceObj) {
      return res.status(400).json({ message: "Invalid size" });
    }  
    let cart = await Cart.findOne({ user: userId });// after finding product from the cart.
    // Check their existance in the cart . 
       const existingItemIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId &&
        item.size === size
    );
    if(existingItemIndex===-1)
      {
        return res.status(404).json({ message: "Item not found in cart" });
      }
      if(cart.items[existingItemIndex].quantity>1)
      {
        cart.items[existingItemIndex].quantity -= 1;
      }
      else{
        // 🔥 FIXED LINE
      cart.items.splice(existingItemIndex, 1);
      }
          // 🔥 DELETE CART IF EMPTY
    if (cart.items.length === 0) {
      await Cart.deleteOne({ user: userId });
      return res.json({
        items: [],
        totalsum: 0,
        message: "Cart cleared",
      });
    }
    
     await cart.save();
    
        res.json({ message: "Item Removed from cart ", cart });
  } catch (error) {
    res.status(500).json({ message: "Remove from cart failed" });
  }
}

export const clearcart = async (req, res) => {
  try {
    const userId = req.user.id;

    await Cart.deleteOne({ user: userId });

    res.json({
      items: [],
      totalsum: 0,
      message: "Cart cleared successfully",
    });
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json({ message: "Failed to clear cart" });
  }
};

export const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId })
      .populate("items.product");

    if (!cart) {
      return res.json({ items: [], totalsum: 0 });
    }

    // 🔥 REMOVE invalid items automatically
    const validItems = cart.items.filter(item => item.product);

    const totalsum = validItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    res.json({
      items: validItems,
      totalsum,
    });
  } catch (error) {
    console.error("getUserCart error:", error); // 🔥 SEE REAL ERROR
    res.status(500).json({ message: "Failed to fetch cart" });
  }
};
