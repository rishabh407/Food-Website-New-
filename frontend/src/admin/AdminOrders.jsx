// import { useEffect, useState } from "react";
// import api from "../api/axiosInstance";
// import { CheckCircle, Clock } from "lucide-react";

// const AdminOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch all orders
//   const fetchOrders = async () => {
//     try {
//       const res = await api.get("/admin/orders", {
//         withCredentials: true,
//       });
//       setOrders(res.data.orders);
//     } catch (error) {
//       console.error("Failed to fetch orders", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Mark order as delivered (updates paymentStatus also)
//   const markDelivered = async (orderId) => {
//     try {
//       await api.put(
//         `/admin/orders/${orderId}/deliver`,
//         {},
//         { withCredentials: true }
//       );
//       fetchOrders(); // refresh list
//     } catch (error) {
//       console.error("Failed to mark delivered", error);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64 text-gray-500">
//         Loading orders...
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* PAGE HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-800">
//           Orders Management
//         </h1>
//         <p className="text-gray-500 mt-1">
//           Manage customer orders and delivery status
//         </p>
//       </div>

//       {/* ORDERS LIST */}
//       {orders.length === 0 ? (
//         <div className="bg-white p-6 rounded-xl border text-gray-500">
//           No orders found.
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {orders.map((order) => (
//             <div
//               key={order._id}
//               className="bg-white rounded-xl shadow-sm border p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
//             >
//               {/* LEFT INFO */}
//               <div className="space-y-1">
//                 <p className="font-semibold text-gray-800">
//                   {order.user?.name || "Unknown User"}
//                 </p>
//                 <p className="text-xs text-gray-500">
//                   Order ID: {order._id}
//                 </p>
//                 <p className="text-sm text-gray-700">
//                   Amount: ₹{order.totalAmount}
//                 </p>

//                 {/* STATUS INFO */}
//                 <div className="flex flex-wrap gap-3 mt-2">
//                   {/* Order Status */}
//                   <span
//                     className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full
//                     ${
//                       order.orderStatus === "DELIVERED"
//                         ? "bg-green-100 text-green-600"
//                         : "bg-yellow-100 text-yellow-600"
//                     }`}
//                   >
//                     {order.orderStatus === "DELIVERED" ? (
//                       <CheckCircle size={14} />
//                     ) : (
//                       <Clock size={14} />
//                     )}
//                     {order.orderStatus}
//                   </span>

//                   {/* Payment Status */}
//                   <span
//                     className={`inline-flex items-center px-3 py-1 text-xs rounded-full
//                     ${
//                       order.paymentStatus === "PAID"
//                         ? "bg-green-100 text-green-600"
//                         : "bg-yellow-100 text-yellow-600"
//                     }`}
//                   >
//                     Payment: {order.paymentStatus}
//                   </span>
//                 </div>
//               </div>

//               {/* ACTION */}
//               <div className="flex sm:flex-col gap-2">
//                 {order.orderStatus !== "DELIVERED" ? (
//                   <button
//                     onClick={() => markDelivered(order._id)}
//                     className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition"
//                   >
//                     Mark Delivered
//                   </button>
//                 ) : (
//                   <span className="text-green-600 font-semibold text-sm">
//                     Completed
//                   </span>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminOrders;
import { useEffect, useState, useCallback } from "react";
import api from "../api/axiosInstance";
import { CheckCircle, Clock, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState(null);

  // ================= FETCH ORDERS =================
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/orders", {
        withCredentials: true,
      });
      setOrders(res.data.orders || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ================= MARK DELIVERED =================
  const markDelivered = async (orderId) => {
    const confirmAction = window.confirm(
      "Are you sure you want to mark this order as Delivered?"
    );
    if (!confirmAction) return;

    try {
      setUpdatingId(orderId);

      await api.put(
        `/admin/orders/${orderId}/deliver`,
        {},
        { withCredentials: true }
      );

      // Optimistic UI update (no full refetch)
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId
            ? {
                ...order,
                orderStatus: "DELIVERED",
                paymentStatus: "PAID",
              }
            : order
        )
      );

      toast.success("Order marked as Delivered!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update order.");
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // ================= LOADING STATE =================
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <Loader2 className="animate-spin mr-2" size={20} />
        Loading orders...
      </div>
    );
  }

  // ================= ERROR STATE =================
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 p-6 rounded-xl">
        {error}
        <button
          onClick={fetchOrders}
          className="ml-4 px-3 py-1 bg-red-600 text-white rounded-md text-sm"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Orders Management
        </h1>
        <p className="text-gray-500 mt-1">
          Manage customer orders and delivery status
        </p>
      </div>

      {/* EMPTY STATE */}
      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-xl border text-gray-500 text-center">
          No orders found.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl shadow-sm border p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              {/* LEFT INFO */}
              <div className="space-y-1">
                <p className="font-semibold text-gray-800">
                  {order.user?.name || "Unknown User"}
                </p>
                <p className="text-xs text-gray-500">
                  Order ID: {order._id}
                </p>
                <p className="text-sm text-gray-700">
                  Amount: ₹{order.totalAmount}
                </p>

                {/* STATUS BADGES */}
                <div className="flex flex-wrap gap-3 mt-2">
                  {/* Order Status */}
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full
                    ${
                      order.orderStatus === "DELIVERED"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {order.orderStatus === "DELIVERED" ? (
                      <CheckCircle size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                    {order.orderStatus}
                  </span>

                  {/* Payment Status */}
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs rounded-full
                    ${
                      order.paymentStatus === "PAID"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                </div>
              </div>

              {/* ACTION */}
              <div className="flex sm:flex-col gap-2">
                {order.orderStatus !== "DELIVERED" ? (
                  <button
                    onClick={() => markDelivered(order._id)}
                    disabled={updatingId === order._id}
                    className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {updatingId === order._id ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      "Mark Delivered"
                    )}
                  </button>
                ) : (
                  <span className="text-green-600 font-semibold text-sm">
                    Completed
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;