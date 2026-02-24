// import React, { useEffect, useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useDispatch } from "react-redux";

// /* =======================
//    GLOBAL UI COMPONENTS
// ======================= */
// import Navbar from "./Components/Navbar";
// import Footer from "./Components/Footer";
// import ScrollToTop from "./OtherUIEffectDesigns/ScrollToTop";
// import { Toaster } from "react-hot-toast";

// /* =======================
//    USER PAGES
// ======================= */
// import Home from "./pages/Home";
// import Menu from "./pages/Menu";
// import About from "./pages/About";
// import Gallery from "./pages/Gallery";
// import Checkout from "./pages/Checkout";
// import Cart from "./pages/Cart";
// import Wishlist from "./pages/Wishlist";
// import Profile from "./pages/Profile";
// import Dashboard from "./pages/Account";
// import Orders from "./pages/Orders";

// /* =======================
//    AUTH (USER)
// ======================= */
// import AuthModal from "./Components/AuthModal";
// import { useAuth } from "./Context/AuthContext";

// /* =======================
//    REDUX ACTIONS
// ======================= */
// import { fetchCartAsync } from "./redux/cartActions";
// import { fetchWishlistAsync } from "./redux/wishlistactions";

// /* =======================
//    API
// ======================= */
// import api from "./api/axiosInstance";
// import AdminProtectedRoute from "./admin/AdminProtectedRoute";
// import AdminLogin from "./admin/AdminLogin";
// import AdminDashboard from "./admin/AdminDashboard";

// /* =======================
//    ADMIN (NEW – ISOLATED)
// ======================= */


// const App = () => {
//   /* =======================
//      AUTH STATE
//   ======================= */
//   const { userdata, setuserdata } = useAuth();
//   const dispatch = useDispatch();

//   const [showAuthModal, setShowAuthModal] = useState(false);
//   const [authType, setAuthType] = useState("login");

//   /* =======================
//      RESTORE USER SESSION
//   ======================= */
//   useEffect(() => {
//     const restoreAuth = async () => {
//       try {
//         const res = await api.get("/me", { withCredentials: true });
//         setuserdata(res.data.user);
//         setShowAuthModal(false);
//       } catch (error) {
//         // user not logged in (silent fail)
//       }
//     };
//     restoreAuth();
//   }, [setuserdata]);

//   /* =======================
//      FETCH USER DATA
//   ======================= */
//   useEffect(() => {
//     if (userdata) {
//       dispatch(fetchCartAsync());
//       dispatch(fetchWishlistAsync());
//     }
//   }, [userdata, dispatch]);

//   return (
//     <>
//       <BrowserRouter>
//         <ScrollToTop />
//         <Toaster position="top-right" reverseOrder={false} />

//         {/* NAVBAR (USER ONLY) */}
//         <Navbar
//           onLoginClick={() => {
//             setAuthType("login");
//             setShowAuthModal(true);
//           }}
//           onRegisterClick={() => {
//             setAuthType("register");
//             setShowAuthModal(true);
//           }}
//         />

//         {/* ROUTES */}
//         <Routes>
//           {/* =======================
//              USER ROUTES
//           ======================= */}
//           <Route path="/" element={<Home />} />
//           <Route
//             path="/menu"
//             element={
//               <Menu
//                 onLoginClick={() => {
//                   setAuthType("login");
//                   setShowAuthModal(true);
//                 }}
//               />
//             }
//           />
//           <Route path="/about" element={<About />} />
//           <Route path="/gallery" element={<Gallery />} />
//           <Route path="/checkout" element={<Checkout />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/wishlist" element={<Wishlist />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/account" element={<Dashboard />} />
//           <Route path="/orders" element={<Orders />} />

//           {/* =======================
//              ADMIN ROUTES (NEW)
//           ======================= */}
//           <Route path="/admin/login" element={<AdminLogin />} />

//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminProtectedRoute>
//                 <AdminDashboard />
//               </AdminProtectedRoute>
//             }
//           />
//         </Routes>

//         {/* USER AUTH MODAL ONLY */}
//         <AuthModal
//           isOpen={showAuthModal}
//           type={authType}
//           setAuthType={setAuthType}
//           onClose={() => setShowAuthModal(false)}
//         />

//         {/* FOOTER (USER PAGES ONLY – OPTIONAL TO HIDE FOR ADMIN) */}
//         <Footer />
//       </BrowserRouter>
//     </>
//   );
// };

// export default App;

import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";

/* =======================
   GLOBAL UI
======================= */
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./OtherUIEffectDesigns/ScrollToTop";
import { Toaster } from "react-hot-toast";

/* =======================
   USER PAGES
======================= */
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Account";
import Orders from "./pages/Orders";

/* =======================
   USER AUTH
======================= */
import AuthModal from "./Components/AuthModal";
import { useAuth } from "./Context/AuthContext";

/* =======================
   REDUX
======================= */
import { fetchCartAsync } from "./redux/cartActions";
import { fetchWishlistAsync } from "./redux/wishlistactions";

/* =======================
   API
======================= */
import api from "./api/axiosInstance";

/* =======================
   ADMIN
======================= */
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProtectedRoute from "./admin/AdminProtectedRoute";
import AdminLayout from "./admin/AdminLayout";
import AdminOrders from "./admin/AdminOrders";
import AdminProducts from "./admin/AdminProducts";

/* =======================
   APP WRAPPER
======================= */
const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  const { userdata, setuserdata } = useAuth();
  const dispatch = useDispatch();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState("login");

  /* =======================
     RESTORE USER SESSION
  ======================= */
  useEffect(() => {
    const restoreAuth = async () => {
      try {
        const res = await api.get("/me", { withCredentials: true });
        setuserdata(res.data.user);
        setShowAuthModal(false);
      } catch {
        // silent fail (not logged in)
      }
    };
    restoreAuth();
  }, [setuserdata]);

  /* =======================
     FETCH USER DATA
  ======================= */
  useEffect(() => {
    if (userdata) {
      dispatch(fetchCartAsync());
      dispatch(fetchWishlistAsync());
    }
  }, [userdata, dispatch]);

  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" />

      {/* ❌ NAVBAR ONLY FOR USERS */}
      {!isAdminRoute && (
        <Navbar
          onLoginClick={() => {
            setAuthType("login");
            setShowAuthModal(true);
          }}
          onRegisterClick={() => {
            setAuthType("register");
            setShowAuthModal(true);
          }}
        />
      )}

      {/* ROUTES */}
      <Routes>
        {/* =======================
           USER ROUTES
        ======================= */}
        <Route path="/" element={<Home />} />
        <Route
          path="/menu"
          element={
            <Menu
              onLoginClick={() => {
                setAuthType("login");
                setShowAuthModal(true);
              }}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/account" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />

        {/* =======================
           ADMIN ROUTES (NO HEADER/FOOTER)
        ======================= */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
  <Route path="products" element={<AdminProducts />} />
        </Route>
      </Routes>

      {/* ❌ AUTH MODAL ONLY FOR USERS */}
      {!isAdminRoute && (
        <AuthModal
          isOpen={showAuthModal}
          type={authType}
          setAuthType={setAuthType}
          onClose={() => setShowAuthModal(false)}
        />
      )}

      {/* ❌ FOOTER ONLY FOR USERS */}
      {!isAdminRoute && <Footer />}
    </>
  );
};

/* =======================
   ROOT
======================= */
const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;