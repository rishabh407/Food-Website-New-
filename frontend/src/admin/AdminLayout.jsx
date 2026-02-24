// import { Outlet, NavLink, useNavigate } from "react-router-dom";
// import { LayoutDashboard, ShoppingBag, ClipboardList, LogOut } from "lucide-react";
// import api from "../api/axiosInstance";

// const AdminLayout = () => {
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await api.post("/admin/logout", {}, { withCredentials: true });
//       navigate("/admin/login");
//     } catch {
//       navigate("/admin/login");
//     }
//   };

//   return (
//     <div className="min-h-screen flex bg-neutral-100">

//       {/* =======================
//           SIDEBAR
//       ======================= */}
//       <aside className="w-64 bg-gradient-to-b from-neutral-900 to-black text-white flex flex-col">

//         {/* LOGO */}
//         <div className="px-6 py-5 border-b border-white/10">
//           <h1 className="text-2xl font-bold text-orange-500">
//             Foodies
//           </h1>
//           <p className="text-xs text-gray-400 mt-1">
//             Admin Panel
//           </p>
//         </div>

//         {/* NAVIGATION */}
//         <nav className="flex-1 px-4 py-6 space-y-2">
//           <NavLink
//             to="/admin/dashboard"
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-3 rounded-lg transition
//               ${isActive
//                 ? "bg-orange-500 text-white"
//                 : "text-gray-300 hover:bg-white/10"}`
//             }
//           >
//             <LayoutDashboard size={18} />
//             Dashboard
//           </NavLink>

//           <NavLink
//             to="/admin/orders"
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-3 rounded-lg transition
//               ${isActive
//                 ? "bg-orange-500 text-white"
//                 : "text-gray-300 hover:bg-white/10"}`
//             }
//           >
//             <ClipboardList size={18} />
//             Orders
//           </NavLink>

//           <NavLink
//             to="/admin/products"
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-3 rounded-lg transition
//               ${isActive
//                 ? "bg-orange-500 text-white"
//                 : "text-gray-300 hover:bg-white/10"}`
//             }
//           >
//             <ShoppingBag size={18} />
//             Products
//           </NavLink>
//         </nav>

//         {/* LOGOUT */}
//         <div className="px-4 py-4 border-t border-white/10">
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* =======================
//           MAIN CONTENT
//       ======================= */}
//       <div className="flex-1 flex flex-col">

//         {/* TOP BAR */}
//         <header className="h-16 bg-white border-b flex items-center justify-between px-6">
//           <h2 className="text-lg font-semibold text-gray-800">
//             Admin Dashboard
//           </h2>
//         </header>

//         {/* PAGE CONTENT */}
//         <main className="flex-1 p-6 overflow-y-auto">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  LogOut,
} from "lucide-react";
import api from "../api/axiosInstance";

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/admin/logout", {}, { withCredentials: true });
      navigate("/");
    } catch {
      navigate("/admin/login");
    }
  };

  return (
    <div className="min-h-screen flex bg-neutral-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-gradient-to-b from-neutral-900 to-black text-white flex flex-col h-screen sticky top-0">
        {/* LOGO */}
        <div className="px-6 py-5 border-b border-white/10">
          <h1 className="text-2xl font-bold text-orange-500">
            Foodies
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Admin Panel
          </p>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition
              ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "text-gray-300 hover:bg-white/10"
              }`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition
              ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "text-gray-300 hover:bg-white/10"
              }`
            }
          >
            <ClipboardList size={18} />
            Orders
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition
              ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "text-gray-300 hover:bg-white/10"
              }`
            }
          >
            <ShoppingBag size={18} />
            Products
          </NavLink>
        </nav>

        {/* LOGOUT */}
        <div className="px-4 py-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="h-16 bg-white border-b flex items-center px-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Admin Dashboard
          </h2>
        </header>

        {/* SCROLLABLE CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;