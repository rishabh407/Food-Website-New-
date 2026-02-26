import { useEffect, useState, useCallback, useMemo } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { Loader2, Search, X } from "lucide-react";
import toast from "react-hot-toast";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState(null);

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  /* ================= FETCH ORDERS ================= */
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
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  /* ================= MARK DELIVERED ================= */
  const markDelivered = async (orderId) => {
    if (!window.confirm("Mark this order as Delivered?")) return;

    try {
      setUpdatingId(orderId);

      const res = await api.put(
        `/admin/orders/${orderId}/deliver`,
        {},
        { withCredentials: true }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? res.data.order : order
        )
      );

      toast.success("Order marked as Delivered");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  /* ================= FILTER + SEARCH ================= */
  const filteredOrders = useMemo(() => {
    return orders
      .filter((o) =>
        statusFilter === "ALL" ? true : o.orderStatus === statusFilter
      )
      .filter(
        (o) =>
          o._id.includes(search) ||
          o.user?.name?.toLowerCase().includes(search.toLowerCase())
      );
  }, [orders, statusFilter, search]);

  /* ================= SUMMARY ================= */
  const totalRevenue = orders.reduce(
    (acc, o) => acc + o.totalAmount,
    0
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <Loader2 className="animate-spin mr-2" size={20} />
        Loading orders...
      </div>
    );
  }

  if (error) {
    return <div className="text-red-600 p-6">{error}</div>;
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Orders Management</h1>
        <p className="text-gray-500 text-sm">
          Manage customer orders
        </p>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Total Orders" value={orders.length} />
        <Stat
          title="Pending"
          value={orders.filter(o => o.orderStatus !== "DELIVERED").length}
        />
        <Stat
          title="Delivered"
          value={orders.filter(o => o.orderStatus === "DELIVERED").length}
        />
        <Stat title="Revenue" value={`₹${totalRevenue}`} />
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="relative w-full md:w-72">
          <Search
            size={16}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search order or user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2 border rounded-md w-full"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {["ALL", "PLACED", "DELIVERED"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-md text-sm ${
                  statusFilter === status
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* ORDER LIST */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white p-6 text-center text-gray-500 rounded-xl border">
            No orders found
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl border shadow-sm p-4 hover:shadow-md transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                {/* LEFT */}
                <div>
                  <p className="font-semibold">
                    {order.user?.name || "Unknown User"}
                  </p>
                  <p className="text-xs text-gray-500">
                    Order ID: {order._id}
                  </p>
                  <p className="text-sm">₹{order.totalAmount}</p>

                  <div className="flex gap-2 mt-2">
                    <Badge value={order.orderStatus} />
                    <Badge value={order.paymentStatus} />
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="px-4 py-2 text-sm border rounded-md"
                  >
                    View
                  </button>

                  {order.orderStatus !== "DELIVERED" &&
                    order.orderStatus !== "CANCELLED" && (
                      <button
                        onClick={() => markDelivered(order._id)}
                        disabled={updatingId === order._id}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-md disabled:opacity-50"
                      >
                        {updatingId === order._id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          "Deliver"
                        )}
                      </button>
                    )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ================= ORDER DETAILS MODAL ================= */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 relative">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute right-4 top-4"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Order Details
            </h2>

            <p><b>User:</b> {selectedOrder.user?.name}</p>
            <p><b>Email:</b> {selectedOrder.user?.email}</p>
            <p><b>Total:</b> ₹{selectedOrder.totalAmount}</p>

            {/* ITEMS */}
            <div className="mt-4 space-y-2">
              <h3 className="font-medium">Items</h3>

              {selectedOrder.items.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3 border-b pb-2"
                >
                  <img
                    src={`${API_BASE_URL}${item.image}`}
                    alt="product"
                    className="w-12 h-12 rounded object-cover"
                  />

                  <div className="text-sm">
                    <p className="font-medium">
                      {item.product?.name || "Product"}
                    </p>
                    <p className="text-xs text-gray-500">
                      Size: {item.size}
                    </p>
                    <p className="text-xs">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ADDRESS */}
            <div className="mt-4 text-sm">
              <h3 className="font-medium mb-1">
                Shipping Address
              </h3>
              <p>{selectedOrder.shippingAddress.name}</p>
              <p>{selectedOrder.shippingAddress.phone}</p>
              <p>
                {selectedOrder.shippingAddress.address},{" "}
                {selectedOrder.shippingAddress.city}
              </p>
              <p>{selectedOrder.shippingAddress.pincode}</p>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= SMALL COMPONENTS ================= */
const Stat = ({ title, value }) => (
  <div className="bg-white border rounded-xl p-4 shadow-sm">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-xl font-bold mt-1">{value}</p>
  </div>
);

const Badge = ({ value }) => {
  const colors = {
    PLACED: "bg-blue-100 text-blue-600",
    PROCESSING: "bg-yellow-100 text-yellow-600",
    SHIPPED: "bg-purple-100 text-purple-600",
    DELIVERED: "bg-green-100 text-green-600",
    CANCELLED: "bg-red-100 text-red-600",
    PAID: "bg-green-100 text-green-600",
    PENDING: "bg-yellow-100 text-yellow-600",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full ${
        colors[value] || "bg-gray-100"
      }`}
    >
      {value}
    </span>
  );
};

export default AdminOrders;