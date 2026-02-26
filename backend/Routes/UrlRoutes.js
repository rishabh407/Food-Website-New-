import express from "express";
import bcrypt from "bcrypt";
import { categorywisedata, getallitemsdata} from "../Controllers/Product.js";
import { authenticate } from "../Middlewares/authenticatemiddleware.js";
import { getMe, loginuser, logout, registeruser, updateProfile } from "../Controllers/auth.controller.js";
import { additemtocart, clearcart, getUserCart, removeFromCart } from "../Controllers/cart.controller.js";
import { addtowishlist, cleartowishlist, gettowishlist, removetowishlist } from "../Controllers/wishlist.controller.js";
import { fetchorderdetails, fetchTotalOrders, orderdetails } from "../Controllers/order.controller.js";

const router=new express.Router();

// User Routes
router.get("/me",authenticate,getMe);
router.post("/login",loginuser);
router.post("/logout",logout);
router.post("/register",registeruser);

// User Cart Items
router.post("/cart/add",authenticate,additemtocart);
router.post("/cart/remove",authenticate,removeFromCart);
router.delete("/cart/clear",authenticate,clearcart);
router.get("/cart", authenticate, getUserCart); 


// User Wishlist Items 
router.post("/wishlist/add", authenticate,addtowishlist);
router.get("/wishlist", authenticate, gettowishlist); 
router.post("/wishlist/remove", authenticate, removetowishlist);
router.delete("/wishlist/clear", authenticate, cleartowishlist); 

// Order Details
router.post("/order/details",authenticate,orderdetails);
router.get("/order/fetchdetails",authenticate,fetchorderdetails);
router.get("/totalorders",authenticate, fetchTotalOrders);

// Profile details
router.put("/user/profile",authenticate, updateProfile);

// Controller.js
router.get("/products",getallitemsdata);
router.get("/category/:id",categorywisedata)

export default router;