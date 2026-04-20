import React, { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { Package, Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

const ORDERS_PER_PAGE = 2;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/order/fetchdetails", {
          withCredentials: true,
        });
        setOrders(res.data.orders);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);
  const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
  const paginatedOrders = orders.slice(startIndex, startIndex + ORDERS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <Package size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600">You have not placed any orders yet.</p>
          </div>
        ) : (
          <>
            {/* ORDER CARDS — only sliced orders render */}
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
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock size={14} />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700 w-fit">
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
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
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

            {/* PAGINATION — always shown when orders exist */}
            <div className="flex flex-col sm:flex-row items-center justify-between mt-8 mb-10 gap-4">
              <p className="text-sm text-gray-500">
                Showing {startIndex + 1}–{Math.min(startIndex + ORDERS_PER_PAGE, orders.length)} of {orders.length} orders
              </p>

              <div className="flex items-center gap-2">
                {/* PREV */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>

                {/* PAGE NUMBERS */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium border transition-colors ${
                      currentPage === page
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-200 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* NEXT */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Orders;