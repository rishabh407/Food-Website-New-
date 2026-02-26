import { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { Trash2, Star, PackageCheck } from "lucide-react";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const [search, setSearch] = useState("");
const [categoryFilter, setCategoryFilter] = useState("");
const [vegFilter, setVegFilter] = useState("");
const [availabilityFilter, setAvailabilityFilter] = useState("");

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/products");
      setProducts(res.data.products || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  /* ================= TOGGLE AVAILABILITY ================= */
  const toggleAvailability = async (id) => {
    try {
      await api.put(`/admin/products/${id}/toggle-availability`);
      setProducts((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, isAvailable: !p.isAvailable } : p
        )
      );
    } catch {
      alert("Failed to update availability");
    }
  };

  /* ================= TOGGLE BEST SELLER ================= */
  const toggleBestSeller = async (id) => {
    try {
      await api.put(`/admin/products/${id}/toggle-bestseller`);
      setProducts((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, isBestSeller: !p.isBestSeller } : p
        )
      );
    } catch {
      alert("Failed to update best seller");
    }
  };

  const filteredProducts = products.filter((p) => {
  // Search
  if (
    search &&
    !p.name.toLowerCase().includes(search.toLowerCase())
  ) {
    return false;
  }

  // Category
  if (categoryFilter && p.category !== categoryFilter) {
    return false;
  }

  // Veg / Non-Veg
  if (
    vegFilter !== "" &&
    String(p.isVegetarian) !== vegFilter
  ) {
    return false;
  }

  // Availability
  if (
    availabilityFilter !== "" &&
    String(p.isAvailable) !== availabilityFilter
  ) {
    return false;
  }

  return true;
});

  /* ================= DELETE PRODUCT ================= */
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await api.delete(`/admin/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading products...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div className="p-6 text-center text-red-500 font-medium">
        {error}
      </div>
    );
  }

  /* ================= EMPTY STATE ================= */
  if (products.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No products found.
      </div>
    );
  }

  /* ================= MAIN UI ================= */
  return (
    <div className="bg-white shadow rounded-xl p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-800">
        Products Management
      </h1>

{/* ================= SEARCH & FILTERS ================= */}
<div className="flex flex-col lg:flex-row gap-3 mb-6">

  {/* SEARCH */}
  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg px-4 py-2 w-full lg:w-64"
  />

  {/* CATEGORY FILTER */}
  <select
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
    className="border rounded-lg px-3 py-2"
  >
    <option value="">All Categories</option>
    {[...new Set(products.map(p => p.category))].map(cat => (
      <option key={cat} value={cat}>{cat}</option>
    ))}
  </select>

  {/* VEG FILTER */}
  <select
    value={vegFilter}
    onChange={(e) => setVegFilter(e.target.value)}
    className="border rounded-lg px-3 py-2"
  >
    <option value="">All Types</option>
    <option value="true">Veg</option>
    <option value="false">Non-Veg</option>
  </select>

  {/* AVAILABILITY FILTER */}
  <select
    value={availabilityFilter}
    onChange={(e) => setAvailabilityFilter(e.target.value)}
    className="border rounded-lg px-3 py-2"
  >
    <option value="">All Status</option>
    <option value="true">Available</option>
    <option value="false">Unavailable</option>
  </select>

  {/* CLEAR FILTERS */}
  <button
    onClick={() => {
      setSearch("");
      setCategoryFilter("");
      setVegFilter("");
      setAvailabilityFilter("");
    }}
    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
  >
    Clear
  </button>
</div>
      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-50 text-gray-600">
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Pricing</th>
              <th className="p-3">Availability</th>
              <th className="p-3">Best Seller</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((p) => (
              <tr
                key={p._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">
                  <img
                    src={`${API_BASE_URL}${p.image_url}`}
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                </td>

                <td className="p-3 font-medium text-gray-800">
                  {p.name}
                  <div className="text-xs text-gray-500">
                    {p.isVegetarian ? "Veg" : "Non-Veg"}
                  </div>
                </td>

                <td className="p-3 text-gray-600">{p.category}</td>

                <td className="p-3 text-gray-600">
                  {p.pricing?.map((price) => (
                    <div key={price.size}>
                      {price.size} – ₹{price.price}
                    </div>
                  ))}
                </td>

                <td className="p-3">
                  <button
                    onClick={() => toggleAvailability(p._id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      p.isAvailable
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {p.isAvailable ? "Available" : "Unavailable"}
                  </button>
                </td>

                <td className="p-3">
                  <button
                    onClick={() => toggleBestSeller(p._id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                      p.isBestSeller
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    <Star size={14} />
                    {p.isBestSeller ? "Yes" : "No"}
                  </button>
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARD VIEW ================= */}
      <div className="md:hidden space-y-4">
        {filteredProducts.map((p) => (
          <div
            key={p._id}
            className="border rounded-lg p-4 shadow-sm bg-gray-50"
          >
            <div className="flex gap-4">
              <img
                src={`${API_BASE_URL}${p.image_url}`}
                alt={p.name}
                className="w-20 h-20 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">
                  {p.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {p.category} • {p.isVegetarian ? "Veg" : "Non-Veg"}
                </p>

                <div className="mt-2 text-sm text-gray-600">
                  {p.pricing?.map((price) => (
                    <div key={price.size}>
                      {price.size} – ₹{price.price}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => toggleAvailability(p._id)}
                className={`px-3 py-1 rounded-full text-xs ${
                  p.isAvailable
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {p.isAvailable ? "Available" : "Unavailable"}
              </button>

              <button
                onClick={() => toggleBestSeller(p._id)}
                className={`px-3 py-1 rounded-full text-xs ${
                  p.isBestSeller
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                Best Seller: {p.isBestSeller ? "Yes" : "No"}
              </button>

              <button
                onClick={() => deleteProduct(p._id)}
                className="ml-auto text-red-500 text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;