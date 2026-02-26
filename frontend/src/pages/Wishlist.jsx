import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearWishlist } from "../redux/wishlistSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrash, FaShoppingCart, FaHeartBroken, FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../api/axiosInstance";
import { useAuth } from "../Context/AuthContext";
import { addToCartAsync } from "../redux/cartActions";
import { clearWishlistAsync, removeFromWishlistAsync } from "../redux/wishlistactions";

const Wishlist = () => {
  const { userdata } = useAuth();
  const { Items } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemoveFromWishlist = (item) => {
    dispatch(removeFromWishlistAsync(item));
    toast.success(`${item.name} removed from wishlist`);
  };

  /* ================= ADD TO CART WITH DIETARY INFO ================= */
  const handleAddToCart = (item) => {
    // We pass isVegetarian and isBestSeller so the Cart page shows the correct dots
    dispatch(addToCartAsync({
      _id: item._id || item.id,
      name: item.name,
      image_url: item.image_url,
      size: item.size,
      price: item.price,
      isVegetarian: item.isVegetarian, // Preserves the Green/Red dot in Cart
      isBestSeller: item.isBestSeller,
      quantity: 1
    }));
    toast.success(`${item.name} added to cart! 🛒`);
  };

  const handleClearWishlist = () => {
    dispatch(clearWishlistAsync());
    toast.success("Wishlist cleared");
  };

  useEffect(() => {
    if (!userdata) {
      dispatch(clearWishlist());
      return;
    }
  }, [userdata, dispatch]);

  /* ================= MODERN COMPACT BADGE COMPONENT ================= */
  const ProductBadges = ({ item }) => (
    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
      {item.isBestSeller && (
        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md border border-yellow-200 shadow-sm">
          <FaStar className="text-yellow-500 text-[10px]" />
          <span className="text-[10px] font-bold text-yellow-700 uppercase tracking-tighter">Bestseller</span>
        </div>
      )}
      
      {/* Logic to show Veg (Green) or Non-Veg (Red) */}
      <div className={`flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md border shadow-sm ${item.isVegetarian ? 'border-green-200' : 'border-red-200'}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${item.isVegetarian ? 'bg-green-600' : 'bg-red-600'}`} />
        <span className={`text-[10px] font-bold uppercase tracking-tighter ${item.isVegetarian ? 'text-green-700' : 'text-red-700'}`}>
          {item.isVegetarian ? 'Veg' : 'Non-Veg'}
        </span>
      </div>
    </div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 px-4 md:px-10 py-20 mt-20">
      <div className="max-w-6xl mx-auto">
        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-red-600 to-pink-500 bg-clip-text text-transparent">
                My Wishlist
              </h1>
              <p className="text-gray-600 text-lg">
                {Items.length > 0
                  ? `${Items.length} item${Items.length > 1 ? 's' : ''} saved for later`
                  : 'Your wishlist is waiting for favorite items'}
              </p>
            </div>
            {Items.length > 0 && (
              <motion.button
                onClick={handleClearWishlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-all border-2 border-red-200 flex items-center gap-2"
              >
                <FaTrash size={14} />
                Clear All
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* WISHLIST CONTENT */}
        <AnimatePresence mode="wait">
          {Items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl shadow-xl p-12 md:p-16 text-center max-w-md mx-auto"
            >
              <div className="text-7xl mb-6">❤️</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-8">Add your favorite dishes and they will appear here!</p>
              <motion.button
                onClick={() => navigate("/menu")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold shadow-lg"
              >
                Browse Menu
              </motion.button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {Items.map((item, index) => (
                  <motion.div
                    key={`${item._id || item.id}-${item.size}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="group bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-100"
                  >
                    {/* TOP IMAGE AREA */}
                    <div className="relative h-48 sm:h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                      <ProductBadges item={item} />
                      <img
                        src={`${API_BASE_URL}${item.image_url}`}
                        alt={item.name}
                        className="h-full w-full object-contain p-4 group-hover:scale-110 transition-transform duration-300 cursor-pointer"
                        onClick={() => navigate(`/product/${item._id || item.id}`)}
                      />
                      {/* REMOVE BUTTON */}
                      <motion.button
                        onClick={() => handleRemoveFromWishlist(item)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors z-20"
                      >
                        <FaHeartBroken className="text-red-500 group-hover:text-white" size={18} />
                      </motion.button>
                    </div>

                    {/* CONTENT AREA */}
                    <div className="p-5">
                      <h3 className="text-xl font-bold mb-2 text-gray-800 line-clamp-1">{item.name}</h3>
                      
                      <div className="flex items-center gap-2 mb-3">
                         <span className="text-xs font-medium px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                           {item.size}
                         </span>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <p className="text-2xl font-black text-red-600">₹{item.price}</p>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex gap-3">
                        <motion.button
                          onClick={() => handleAddToCart(item)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg flex items-center justify-center gap-2"
                        >
                          <FaShoppingCart size={14} /> Add to Cart
                        </motion.button>
                        
                        <motion.button
                          onClick={() => handleRemoveFromWishlist(item)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-4 py-3 rounded-xl text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 transition-colors"
                        >
                          <FaTrash size={14} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Wishlist;