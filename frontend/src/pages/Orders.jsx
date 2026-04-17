// import React, { useEffect, useState } from "react";
// import api, { API_BASE_URL } from "../api/axiosInstance";
// import { Package, Clock, MapPin } from "lucide-react";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await api.get("/order/fetchdetails", {
//           withCredentials: true,
//         });
//         console.log(res.data);
//         setOrders(res.data.orders);
//       } catch (error) {
//         console.error("Failed to fetch orders", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-gray-500">Loading your orders...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-5xl mx-auto">
//         <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
//           📦 My Orders
//         </h1>

//         {orders.length === 0 ? (
//           <div className="bg-white rounded-xl shadow p-10 text-center">
//             <Package size={40} className="mx-auto text-gray-400 mb-3" />
//             <p className="text-gray-600">
//               You have not placed any orders yet.
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {orders.map((order) => (
//               <div
//                 key={order._id}
//                 className="bg-white rounded-xl shadow-sm p-6"
//               >
//                 {/* ORDER HEADER */}
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
//                   <div>
//                     <p className="text-sm text-gray-500">
//                       Order ID:{" "}
//                       <span className="font-medium text-gray-700">
//                         {order._id}
//                       </span>
//                     </p>
//                     <p className="text-sm text-gray-500 flex items-center gap-1">
//                       <Clock size={14} />
//                       {new Date(order.createdAt).toLocaleDateString()}
//                     </p>
//                   </div>

//                   <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700 w-fit">
//                     {order.orderStatus}
//                   </span>
//                 </div>

//                 {/* SHIPPING ADDRESS */}
//                 <div className="bg-gray-50 rounded-lg p-4 mb-4">
//                   <p className="font-semibold text-gray-800 flex items-center gap-2">
//                     <MapPin size={16} />
//                     Delivery Address
//                   </p>
//                   <p className="text-sm text-gray-600 mt-1">
//                     {order.shippingAddress.name},{" "}
//                     {order.shippingAddress.address},{" "}
//                     {order.shippingAddress.city} -{" "}
//                     {order.shippingAddress.pincode}
//                   </p>
//                   <p className="text-sm text-gray-600">
//                     Phone: {order.shippingAddress.phone}
//                   </p>
//                 </div>

//                 {/* ORDER ITEMS */}
//                 <div className="divide-y">
//                   {order.items.map((item, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-4 py-4"
//                     >
//                       <img
//   src={`${API_BASE_URL}${item.image}`}
//   alt={item.product?.name}
//   className="w-16 h-16 object-cover rounded-lg border"
// />
//                       <div className="flex-1">
//                         <p className="font-semibold text-gray-800">
//                           {item.product?.name}
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           Size: {item.size}
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           Quantity: {item.quantity}
//                         </p>
//                       </div>

//                       <p className="font-semibold text-gray-800">
//                         ₹{item.price * item.quantity}
//                       </p>
//                     </div>
//                   ))}
//                 </div>

//                 {/* ORDER FOOTER */}
//                 <div className="flex justify-between items-center mt-4 border-t pt-4">
//                   <p className="text-sm text-gray-600">
//                     Payment: {order.paymentMethod}
//                   </p>
//                   <p className="text-lg font-bold text-gray-800">
//                     Total: ₹{order.totalAmount}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { Package, Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

const ORDERS_PER_PAGE = 3;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/order/fetchdetails", { withCredentials: true });
        setOrders(res.data.orders);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  /* ===== PAGINATION LOGIC ===== */
  const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);

  const paginatedOrders = orders.slice(
    (currentPage - 1) * ORDERS_PER_PAGE,
    currentPage * ORDERS_PER_PAGE
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ===== BUILD PAGE NUMBER ARRAY (shows ellipsis for large ranges) ===== */
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [];
    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
    }
    return pages;
  };

  /* ===== STATUS COLOR ===== */
  const getStatusStyle = (status) => {
    const s = status?.toLowerCase();
    if (s === "delivered")  return "bg-green-100 text-green-700";
    if (s === "cancelled")  return "bg-red-100 text-red-700";
    if (s === "processing") return "bg-yellow-100 text-yellow-700";
    if (s === "shipped")    return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-600";
  };

  /* ===== LOADING ===== */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-5xl mx-auto">

        {/* PAGE HEADING */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            My Orders
          </h1>
          {orders.length > 0 && (
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-700">
                {(currentPage - 1) * ORDERS_PER_PAGE + 1}–
                {Math.min(currentPage * ORDERS_PER_PAGE, orders.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-700">{orders.length}</span>{" "}
              orders
            </p>
          )}
        </div>

        {/* EMPTY STATE */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <Package size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600">You have not placed any orders yet.</p>
          </div>
        ) : (
          <>
            {/* ORDERS LIST */}
            <div className="space-y-6">
              {paginatedOrders.map((order) => (
                <div key={order._id} className="bg-white rounded-xl shadow-sm p-6">

                  {/* ORDER HEADER */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
                    <div>
                      <p className="text-sm text-gray-500">
                        Order ID:{" "}
                        <span className="font-medium text-gray-700">{order._id}</span>
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <Clock size={14} />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm w-fit ${getStatusStyle(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </div>

                  {/* SHIPPING ADDRESS */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="font-semibold text-gray-800 flex items-center gap-2">
                      <MapPin size={16} />
                      Delivery Address
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {order.shippingAddress.name}, {order.shippingAddress.address},{" "}
                      {order.shippingAddress.city} - {order.shippingAddress.pincode}
                    </p>
                    <p className="text-sm text-gray-600">
                      Phone: {order.shippingAddress.phone}
                    </p>
                  </div>

                  {/* ORDER ITEMS */}
                  <div className="divide-y">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 py-4">
                        <img
                          src={`${API_BASE_URL}${item.image}`}
                          alt={item.product?.name}
                          className="w-16 h-16 object-cover rounded-lg border"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{item.product?.name}</p>
                          <p className="text-sm text-gray-500">Size: {item.size}</p>
                          <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-800">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* ORDER FOOTER */}
                  <div className="flex justify-between items-center mt-4 border-t pt-4">
                    <p className="text-sm text-gray-600">Payment: {order.paymentMethod}</p>
                    <p className="text-lg font-bold text-gray-800">
                      Total: ₹{order.totalAmount}
                    </p>
                  </div>

                </div>
              ))}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-10">

                {/* PREV */}
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
                    text-gray-600 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed
                    transition-colors duration-150"
                >
                  <ChevronLeft size={16} />
                  Prev
                </button>

                {/* PAGE NUMBERS */}
                {getPageNumbers().map((page, idx) =>
                  page === "..." ? (
                    <span key={`ellipsis-${idx}`} className="px-2 py-2 text-gray-400 text-sm select-none">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors duration-150
                        ${currentPage === page
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      {page}
                    </button>
                  )
                )}

                {/* NEXT */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
                    text-gray-600 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed
                    transition-colors duration-150"
                >
                  Next
                  <ChevronRight size={16} />
                </button>

              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Orders;