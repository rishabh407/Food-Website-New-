import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  LogOut,
  Menu,
  X,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ================= LOGOUT ================= */
  const handleLogout = async () => {
    try {
      await api.post("/admin/logout", {}, { withCredentials: true });
      toast.success("Admin Logged Out Successfully");
      navigate("/");
    } catch (error) {
      navigate("/admin/login");
    }
  };

  /* ================= NAV STYLE ================= */
  const navItemStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium
    ${
      isActive
        ? "bg-orange-500 text-white shadow"
        : "text-gray-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* ================= MOBILE OVERLAY ================= */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64
        bg-gradient-to-b from-neutral-900 to-black text-white
        flex flex-col transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* ================= LOGO ================= */}
        <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow">
              <UtensilsCrossed size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide">
                Foodies
              </h1>
              <p className="text-xs text-gray-400">
                Admin Panel
              </p>
            </div>
          </div>

          {/* Close (Mobile) */}
          <button
            className="lg:hidden text-gray-400"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* ================= NAVIGATION ================= */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink
            to="/admin/dashboard"
            className={navItemStyle}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={navItemStyle}
            onClick={() => setSidebarOpen(false)}
          >
            <ClipboardList size={18} />
            Orders
          </NavLink>

          <NavLink
            to="/admin/products"
            className={navItemStyle}
            onClick={() => setSidebarOpen(false)}
          >
            <ShoppingBag size={18} />
            Products
          </NavLink>

          <NavLink
            to="/admin/users"
            className={navItemStyle}
            onClick={() => setSidebarOpen(false)}
          >
            <Users size={18} />
            Users
          </NavLink>
        </nav>

        {/* ================= LOGOUT ================= */}
        <div className="px-4 py-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg
            text-red-400 hover:bg-red-500/10 hover:text-red-500 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex flex-col min-h-screen lg:ml-64">
        {/* ================= TOP BAR ================= */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <h2 className="text-lg font-semibold text-gray-800">
              Admin Dashboard
            </h2>
          </div>
        </header>

        {/* ================= PAGE CONTENT ================= */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;