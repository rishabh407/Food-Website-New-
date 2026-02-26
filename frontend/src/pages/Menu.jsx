import { useMemo, useState } from "react";
import { useAllItems } from "../hooks/useAllItems";
import { useCategoryItems } from "../hooks/useCategoryItems";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../Context/AuthContext";
import { addToCartAsync } from "../redux/cartActions";
import { useCategories } from "../hooks/useCategories";
import {
  removeFromWishlistAsync,
  wishlistAsync,
} from "../redux/wishlistactions";

import { FaSearch, FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { API_BASE_URL } from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const Menu = ({ onLoginClick }) => {
  const { userdata } = useAuth();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedSize, setSelectedSize] = useState({});

  /* ================= FETCH DATA ================= */
  const { data: categories = [] } = useCategories();
  const { data: allItems = {}, isLoading } = useAllItems();
  const { data: categoryItems = [] } = useCategoryItems(category);
  const { Items: wishlistItems } = useSelector((state) => state.wishlist);

  const dispatch = useDispatch();

  /* ================= BUILD CATEGORY LIST ================= */
  const CATEGORY_LIST = useMemo(() => {
    return [
      { label: "All", value: null },
      ...categories.map((cat) => ({
        label: cat.replace(/([A-Z])/g, " $1").trim(),
        value: cat,
      })),
    ];
  }, [categories]);

  /* ================= FLATTEN & FILTER ================= */
  const flatAllItems = useMemo(() => Object.values(allItems).flat(), [allItems]);

  const baseItems = useMemo(() => {
    let items = category !== null ? categoryItems : flatAllItems;
    if (search.trim()) {
      items = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return items;
  }, [category, categoryItems, flatAllItems, search]);

  /* ================= HANDLERS ================= */
  const handleCart = (item) => {
    if (!userdata) return onLoginClick();
    if (!item.isAvailable) return;
    
    const selectedIndex = selectedSize[item._id] ?? 0;
    const pricing = item.pricing[selectedIndex];

    dispatch(addToCartAsync({
      _id: item._id,
      name: item.name,
      image_url: item.image_url,
      size: pricing.size,
      price: pricing.price,
    }));
    toast.success(`${item.name} added to cart 🛒`);
  };

  const handleWishlist = (item) => {
    if (!userdata) return onLoginClick();
    if (!item.isAvailable) return;

    const selectedIndex = selectedSize[item._id] ?? 0;
    const pricing = item.pricing[selectedIndex];
    const payload = {
      id: item._id,
      name: item.name,
      image_url: item.image_url,
      size: pricing.size,
      price: pricing.price,
    };

    if (wishlistItems.some(w => w.id === item._id && w.size === pricing.size)) {
      dispatch(removeFromWishlistAsync(payload));
      toast.success("Removed from wishlist");
    } else {
      dispatch(wishlistAsync(payload));
      toast.success("Added to wishlist ❤️");
    }
  };

  const isItemInWishlist = (item) => {
    const selectedIndex = selectedSize[item._id] ?? 0;
    const pricing = item.pricing[selectedIndex];
    return wishlistItems.some(w => w.id === item._id && w.size === pricing.size);
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center mt-20 text-xl font-semibold text-gray-600">
      🍽️ Loading delicious menu...
    </div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 px-4 md:px-10 py-20 mt-20">
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
          Our Menu
        </h1>
        <div className="relative max-w-2xl mx-auto mt-8">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input
            type="text"
            placeholder="Search for your favorite dish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-14 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none text-lg shadow-lg transition-all"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10">
        {/* SIDEBAR CATEGORIES */}
        <aside className="w-full md:w-64 flex md:flex-col gap-3 overflow-x-auto md:sticky md:top-24 self-start pb-4">
          {CATEGORY_LIST.map((item, index) => (
            <button
              key={index}
              onClick={() => setCategory(item.value)}
              className={`px-5 py-3 rounded-xl font-semibold transition-all shadow-md ${
                item.value === category
                  ? "bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg shadow-red-200"
                  : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </aside>

        {/* ITEMS LIST */}
        <ul className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {baseItems.map((item) => (
            <motion.li
              key={item._id}
              whileHover={{ y: -8 }}
              className={`group bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-100 transition-all ${!item.isAvailable ? 'opacity-80' : ''}`}
            >
              {/* IMAGE AREA */}
              <div 
                className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden cursor-pointer" 
                onClick={() => navigate(`/product/${item._id}`)}
              >
                <img
                  src={`${API_BASE_URL}${item.image_url}`}
                  alt={item.name}
                  className={`h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-110 ${!item.isAvailable ? 'grayscale' : ''}`}
                />

                {/* MODERN COMPACT BADGES */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {item.isBestSeller && (
                    <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md border border-yellow-200 shadow-sm">
                      <FaStar className="text-yellow-500 text-[10px]" />
                      <span className="text-[10px] font-bold text-yellow-700 uppercase tracking-tighter">Bestseller</span>
                    </div>
                  )}
                  <div className={`flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md border shadow-sm ${item.isVegetarian ? 'border-green-200' : 'border-red-200'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${item.isVegetarian ? 'bg-green-600' : 'bg-red-600'}`} />
                    <span className={`text-[10px] font-bold uppercase tracking-tighter ${item.isVegetarian ? 'text-green-700' : 'text-red-700'}`}>
                      {item.isVegetarian ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>
                </div>

                {/* WISHLIST BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWishlist(item);
                  }}
                  disabled={!item.isAvailable}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md ${
                    !item.isAvailable ? 'bg-gray-100 text-gray-300' :
                    isItemInWishlist(item) ? "bg-red-500 text-white" : "bg-white/90 backdrop-blur-sm text-red-500 hover:bg-red-500 hover:text-white"
                  }`}
                >
                  <FaHeart size={14} />
                </button>
              </div>

              {/* DETAILS AREA */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-red-600 transition-colors line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4 h-10">{item.description}</p>

                {/* SIZE SELECTOR */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.pricing.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(prev => ({ ...prev, [item._id]: i }))}
                      className={`px-3 py-1 rounded-full text-xs font-medium border-2 transition-all ${
                        (selectedSize[item._id] ?? 0) === i
                          ? "bg-gray-800 text-white border-transparent"
                          : "bg-gray-50 text-gray-600 border-gray-100 hover:border-gray-300"
                      }`}
                    >
                      {p.size}
                    </button>
                  ))}
                </div>

                {/* PRICE & ADD BUTTON */}
                <div className="mt-auto flex items-center justify-between gap-3">
                  <p className="text-2xl font-black text-red-600">
                    ₹{item.pricing[selectedSize[item._id] ?? 0].price}
                  </p>

                  <button
                    onClick={() => handleCart(item)}
                    disabled={!item.isAvailable}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                      item.isAvailable
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:shadow-xl active:scale-95"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                    }`}
                  >
                    {item.isAvailable ? (
                      <><FaShoppingCart size={14} /> Add</>
                    ) : (
                      "Unavailable"
                    )}
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* EMPTY STATE */}
      {baseItems.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-800">No dishes found matching your search.</h3>
        </div>
      )}
    </section>
  );
};

export default Menu;