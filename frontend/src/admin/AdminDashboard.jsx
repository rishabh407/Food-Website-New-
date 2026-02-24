// import { useEffect, useState } from "react";
// import api from "../api/axiosInstance";
// import {
//   TrendingUp,
//   ShoppingCart,
//   Users,
//   Package,
//   CheckCircle,
//   Clock,
// } from "lucide-react";

// const AdminDashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const [statsRes, ordersRes] = await Promise.all([
//           api.get("/admin/stats", { withCredentials: true }),
//           api.get("/admin/orders?limit=5", { withCredentials: true }),
//         ]);

//         setStats(statsRes.data);
//         setOrders(ordersRes.data.orders);
//       } catch (error) {
//         console.error("Failed to load admin dashboard data", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64 text-gray-500">
//         Loading dashboard...
//       </div>
//     );
//   }

//   const statCards = [
//     {
//       title: "Total Revenue",
//       value: `₹${stats.totalRevenue}`,
//       icon: <TrendingUp size={22} />,
//       color: "from-orange-500 to-red-500",
//     },
//     {
//       title: "Total Orders",
//       value: stats.totalOrders,
//       icon: <ShoppingCart size={22} />,
//       color: "from-blue-500 to-indigo-500",
//     },
//     {
//       title: "Customers",
//       value: stats.totalUsers,
//       icon: <Users size={22} />,
//       color: "from-emerald-500 to-green-500",
//     },
//     {
//       title: "Products",
//       value: stats.totalProducts,
//       icon: <Package size={22} />,
//       color: "from-purple-500 to-fuchsia-500",
//     },
//   ];

//   return (
//     <div className="space-y-8">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-800">
//           Dashboard Overview
//         </h1>
//         <p className="text-gray-500 mt-1">
//           Real-time insights from your Foodies platform
//         </p>
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {statCards.map((stat, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-xl shadow-sm border p-6 flex items-center justify-between"
//           >
//             <div>
//               <p className="text-sm text-gray-500">{stat.title}</p>
//               <h2 className="text-2xl font-bold text-gray-800 mt-1">
//                 {stat.value}
//               </h2>
//             </div>
//             <div
//               className={`w-12 h-12 rounded-lg flex items-center justify-center text-white bg-gradient-to-r ${stat.color}`}
//             >
//               {stat.icon}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* RECENT ORDERS */}
//       <div className="bg-white rounded-xl shadow-sm border">
//         <div className="px-6 py-4 border-b flex items-center justify-between">
//           <h2 className="text-lg font-semibold text-gray-800">
//             Recent Orders
//           </h2>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-sm text-gray-500">
//                   Order ID
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm text-gray-500">
//                   Customer
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm text-gray-500">
//                   Amount
//                 </th>
//                 <th className="px-6 py-3 text-left text-sm text-gray-500">
//                   Status
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((order) => (
//                 <tr
//                   key={order._id}
//                   className="border-t hover:bg-gray-50 transition"
//                 >
//                   <td className="px-6 py-4 text-sm text-gray-700">
//                     {order._id}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-700">
//                     {order.user?.name || "Unknown"}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-700">
//                     ₹{order.totalAmount}
//                   </td>
//                   <td className="px-6 py-4">
//                     {order.status === "Delivered" ? (
//                       <span className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
//                         <CheckCircle size={14} />
//                         Delivered
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-600">
//                         <Clock size={14} />
//                         {order.status}
//                       </span>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import {
  TrendingUp,
  ShoppingCart,
  Users,
  Package,
  CheckCircle,
  Clock,
} from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [statsRes, ordersRes] = await Promise.all([
        api.get("/admin/stats", { withCredentials: true }),
        api.get("/admin/orders?limit=5", { withCredentials: true }),
      ]);
      setStats(statsRes.data);
      setOrders(ordersRes.data.orders);
    };
    fetchData();
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ["Revenue", `₹${stats.totalRevenue}`, TrendingUp],
          ["Orders", stats.totalOrders, ShoppingCart],
          ["Customers", stats.totalUsers, Users],
          ["Products", stats.totalProducts, Package],
        ].map(([title, value, Icon], i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow border">
            <p className="text-sm text-gray-500">{title}</p>
            <div className="flex items-center justify-between mt-2">
              <h2 className="text-2xl font-bold">{value}</h2>
              <Icon className="text-orange-500" />
            </div>
          </div>
        ))}
      </div>

      {/* RECENT ORDERS */}
      <div className="space-y-4">
        {orders.map((o) => (
          <div
            key={o._id}
            className="bg-white p-4 rounded-xl shadow border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div>
              <p className="font-semibold">{o.user?.name}</p>
              <p className="text-sm text-gray-500">{o._id}</p>
            </div>

            <div className="text-sm">₹{o.totalAmount}</div>

            <span
              className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full w-fit
              ${
                o.orderStatus === "DELIVERED"
                  ? "bg-green-100 text-green-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {o.orderStatus === "DELIVERED" ? (
                <CheckCircle size={14} />
              ) : (
                <Clock size={14} />
              )}
              {o.orderStatus}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;