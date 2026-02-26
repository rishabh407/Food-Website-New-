import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaShoppingCart,
  FaArrowLeft,
  FaClock,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addToCartAsync } from "../redux/cartActions";
import {
  wishlistAsync,
  removeFromWishlistAsync,
} from "../redux/wishlistactions";
import { useAuth } from "../Context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userdata } = useAuth();
  const dispatch = useDispatch();

  const { Items: wishlistItems } = useSelector(
    (state) => state.wishlist
  );

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================= FETCH PRODUCT ================= */
useEffect(() => {
  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/api/products/${id}`);
      setProduct(data);
      console.log(data);
    } catch (err) {
      // Change this line to see the real error in the UI
      setError(err.response?.data?.message || "Check console for details");
      console.error("Full Error Object:", err);
    } finally {
      setLoading(false);
    }
  };
  fetchProduct();
}, [id]);

  /* ================= FETCH RELATED ================= */
  useEffect(() => {
    if (!product?.category) return;

    const fetchRelated = async () => {
      try {
        const { data } = await api.get(`/category/${product.category}`);
        setRelatedProducts(data.filter((p) => p._id !== product._id));
      } catch (err) {
        console.error("Failed to fetch related products", err);
      }
    };

    fetchRelated();
  }, [product]);
  

  /* ================= WISHLIST CHECK ================= */
  const isInWishlist = () => {
    if (!product) return false;
    const pricing = product.pricing[selectedSize];
    return wishlistItems.some(
      (w) => w.id === product._id && w.size === pricing.size
    );
  };

  /* ================= ADD TO CART ================= */
  const handleCart = () => {
    if (!userdata) return toast.error("Please login first");
    if (!product.isAvailable) return toast.error("Currently unavailable");

    const pricing = product.pricing[selectedSize];

    dispatch(
      addToCartAsync({
        _id: product._id,
        name: product.name,
        image_url: product.image_url,
        size: pricing.size,
        price: pricing.price,
      })
    );

    toast.success("Added to cart 🛒");
  };

  /* ================= WISHLIST ================= */
  const handleWishlist = () => {
    if (!userdata) return toast.error("Please login first");
    if (!product.isAvailable) return; // Prevent action if unavailable

    const pricing = product.pricing[selectedSize];
    const payload = {
      id: product._id,
      name: product.name,
      image_url: product.image_url,
      size: pricing.size,
      price: pricing.price,
    };

    if (isInWishlist()) {
      dispatch(removeFromWishlistAsync(payload));
      toast.success("Removed from wishlist");
    } else {
      dispatch(wishlistAsync(payload));
      toast.success("Added to wishlist ❤️");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 font-medium">
        Loading product...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 font-medium">
        {error}
      </div>
    );

  if (!product) return null;

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP ACTIONS */}
        <div className="flex justify-between items-center mb-8 mt-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition"
          >
            <FaArrowLeft /> Back
          </button>

          <button
            onClick={() => navigate("/menu")}
            className="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
          >
            Browse Menu
          </button>
        </div>

        {/* PRODUCT CARD */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex justify-center"
          >
            <img
              src={`${API_BASE_URL}${product.image_url}`}
              alt={product.name}
              className="w-full max-w-sm object-contain"
            />
          </motion.div>

          {/* DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            {/* BADGES */}
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                {product.category}
              </span>
              {product.isBestSeller && (
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
                  ⭐ Bestseller
                </span>
              )}
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${
                  product.isVegetarian
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {product.isVegetarian ? "Veg" : "Non-Veg"}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            {/* EXTRA INFO */}
            <div className="flex gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <FaClock className="text-orange-500" />
                {product.prepTime} mins
              </div>
              <div>
                {product.isAvailable ? (
                  <span className="text-green-600 font-semibold">In Stock</span>
                ) : (
                  <span className="text-red-600 font-semibold">Currently Unavailable</span>
                )}
              </div>
            </div>

            {/* SIZE SELECTION */}
            <div>
              <h3 className="font-semibold mb-3">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.pricing.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(i)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      selectedSize === i
                        ? "bg-gradient-to-r from-red-600 to-orange-500 text-white border-transparent shadow-md"
                        : "border-gray-300 hover:border-red-500 text-gray-700"
                    }`}
                  >
                    {p.size}
                  </button>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <p className="text-4xl font-bold text-red-600">
              ₹{product.pricing[selectedSize].price}
            </p>

            {/* ACTION BUTTONS (MODIFIED SECTION) */}
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={handleCart}
                disabled={!product.isAvailable}
                className={`flex-1 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                  product.isAvailable
                    ? "bg-green-600 hover:bg-green-700 text-white transform active:scale-95"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {product.isAvailable ? (
                  <>
                    <FaShoppingCart /> Add to Cart
                  </>
                ) : (
                  "Item Not Available"
                )}
              </button>

              <button
                onClick={handleWishlist}
                disabled={!product.isAvailable}
                className={`px-6 py-4 rounded-xl transition-all shadow-md ${
                  !product.isAvailable
                    ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                    : isInWishlist()
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-red-100 text-red-600 hover:bg-red-200"
                }`}
              >
                <FaHeart />
              </button>
            </div>
          </motion.div>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/product/${item._id}`)}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-transparent hover:border-gray-100"
                >
                  <div className="h-40 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden mb-4">
                    <img
                      src={`${API_BASE_URL}${item.image_url}`}
                      alt={item.name}
                      className="h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-red-600 font-bold">₹{item.pricing[0].price}</p>
                    <span className="text-xs text-gray-400">{item.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;