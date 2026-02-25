import { useEffect, useMemo, useState } from "react";
import api from "../api/axiosInstance";
import {
  TrendingUp,
  ShoppingCart,
  Users,
  Package,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const COLORS = ["#22c55e", "#facc15"];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Month filter (YYYY-MM)
  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const [statsRes, ordersRes] = await Promise.all([
          api.get(`/admin/stats?month=${month}`, { withCredentials: true }),
          api.get(`/admin/orders?month=${month}`, { withCredentials: true }),
        ]);

        setStats(statsRes.data);
        setOrders(ordersRes.data.orders || []);
      } catch (err) {
        if (err.response?.status === 401) {
          window.location.href = "/admin/login";
        } else {
          setError("Failed to load dashboard analytics.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [month]);

  /* ================= ANALYTICS ================= */

  // Revenue over time
  const revenueChartData = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (o.orderStatus === "DELIVERED") {
        const date = new Date(o.createdAt).toLocaleDateString();
        map[date] = (map[date] || 0) + o.totalAmount;
      }
    });

    return Object.entries(map).map(([date, revenue]) => ({
      date,
      revenue,
    }));
  }, [orders]);

  // Orders count per day
  const ordersChartData = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      const date = new Date(o.createdAt).toLocaleDateString();
      map[date] = (map[date] || 0) + 1;
    });

    return Object.entries(map).map(([date, orders]) => ({
      date,
      orders,
    }));
  }, [orders]);

  // Status pie
  const statusData = useMemo(() => {
    const delivered = orders.filter(
      (o) => o.orderStatus === "DELIVERED"
    ).length;

    return [
      { name: "Delivered", value: delivered },
      { name: "Pending", value: orders.length - delivered },
    ];
  }, [orders]);

  /* ================= UI STATES ================= */

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto animate-pulse space-y-6">
        <div className="h-6 w-48 bg-gray-200 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-gray-200 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-10">
        {error}
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-10">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="text-sm text-gray-500">
            Analytics for selected month
          </p>
        </div>

        {/* Month Filter */}
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm w-fit"
        />
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          ["Revenue", `₹${stats?.totalRevenue || 0}`, TrendingUp],
          ["Orders", stats?.totalOrders || 0, ShoppingCart],
          ["Customers", stats?.totalUsers || 0, Users],
          ["Products", stats?.totalProducts || 0, Package],
        ].map(([title, value, Icon], i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <div className="flex items-center justify-between mt-2">
              <h2 className="text-3xl font-bold">{value}</h2>
              <Icon className="text-orange-500" size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Revenue */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="font-semibold mb-4">Revenue Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#f97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="font-semibold mb-4">Orders Volume</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#fb923c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ================= STATUS PIE ================= */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h3 className="font-semibold mb-4">Order Status Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {statusData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;