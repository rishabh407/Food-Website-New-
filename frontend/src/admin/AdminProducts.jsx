// import { useEffect, useState } from "react";
// import api, { API_BASE_URL } from "../api/axiosInstance";
// import { Trash2, Star, Pencil } from "lucide-react";
// import ProductModal from "./ProductModal";

// const AdminProducts = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   /* ================= SEARCH & FILTER ================= */
//   const [search, setSearch] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("");
//   const [vegFilter, setVegFilter] = useState("");
//   const [availabilityFilter, setAvailabilityFilter] = useState("");

//   /* ================= MODAL ================= */
//   const [showModal, setShowModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   /* ================= FETCH PRODUCTS ================= */
//   const fetchProducts = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/admin/products");
//       setProducts(res.data.products || []);
//       setError(null);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to fetch products");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= TOGGLES ================= */
//   const toggleAvailability = async (id) => {
//     try {
//       await api.put(`/admin/products/${id}/toggle-availability`);
//       setProducts((prev) =>
//         prev.map((p) =>
//           p._id === id ? { ...p, isAvailable: !p.isAvailable } : p
//         )
//       );
//     } catch {
//       alert("Failed to update availability");
//     }
//   };

//   const toggleBestSeller = async (id) => {
//     try {
//       await api.put(`/admin/products/${id}/toggle-bestseller`);
//       setProducts((prev) =>
//         prev.map((p) =>
//           p._id === id ? { ...p, isBestSeller: !p.isBestSeller } : p
//         )
//       );
//     } catch {
//       alert("Failed to update best seller");
//     }
//   };

//   /* ================= DELETE ================= */
//   const deleteProduct = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?"))
//       return;

//     try {
//       await api.delete(`/admin/products/${id}`);
//       setProducts((prev) => prev.filter((p) => p._id !== id));
//     } catch {
//       alert("Delete failed");
//     }
//   };

//   /* ================= FILTER LOGIC ================= */
//   const filteredProducts = products.filter((p) => {
//     if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
//       return false;

//     if (categoryFilter && p.category !== categoryFilter)
//       return false;

//     if (vegFilter !== "" && String(p.isVegetarian) !== vegFilter)
//       return false;

//     if (
//       availabilityFilter !== "" &&
//       String(p.isAvailable) !== availabilityFilter
//     )
//       return false;

//     return true;
//   });

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   /* ================= STATES ================= */
//   if (loading)
//     return <div className="p-6 text-center">Loading products…</div>;

//   if (error)
//     return <div className="p-6 text-center text-red-500">{error}</div>;

//   if (products.length === 0)
//     return <div className="p-6 text-center">No products found.</div>;

//   /* ================= UI ================= */
//   return (
//     <div className="bg-white shadow rounded-xl p-4 sm:p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-xl sm:text-2xl font-semibold">
//           Products Management
//         </h1>

//         <button
//           onClick={() => {
//             setSelectedProduct(null);
//             setShowModal(true);
//           }}
//           className="px-4 py-2 bg-orange-500 text-white rounded"
//         >
//           + Add Product
//         </button>
//       </div>

//       {/* ================= SEARCH & FILTERS ================= */}
//       <div className="flex flex-col lg:flex-row gap-3 mb-6">
//         <input
//           type="text"
//           placeholder="Search products…"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded-lg px-4 py-2 w-full lg:w-64"
//         />

//         <select
//           value={categoryFilter}
//           onChange={(e) => setCategoryFilter(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         >
//           <option value="">All Categories</option>
//           {[...new Set(products.map((p) => p.category))].map((cat) => (
//             <option key={cat} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>

//         <select
//           value={vegFilter}
//           onChange={(e) => setVegFilter(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         >
//           <option value="">All Types</option>
//           <option value="true">Veg</option>
//           <option value="false">Non-Veg</option>
//         </select>

//         <select
//           value={availabilityFilter}
//           onChange={(e) => setAvailabilityFilter(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         >
//           <option value="">All Status</option>
//           <option value="true">Available</option>
//           <option value="false">Unavailable</option>
//         </select>

//         <button
//           onClick={() => {
//             setSearch("");
//             setCategoryFilter("");
//             setVegFilter("");
//             setAvailabilityFilter("");
//           }}
//           className="px-4 py-2 rounded-lg bg-gray-200"
//         >
//           Clear
//         </button>
//       </div>

//       {/* ================= DESKTOP TABLE ================= */}
//       <div className="hidden md:block overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="p-3">Image</th>
//               <th className="p-3">Name</th>
//               <th className="p-3">Category</th>
//               <th className="p-3">Pricing</th>
//               <th className="p-3">Status</th>
//               <th className="p-3">Best</th>
//               <th className="p-3 text-center">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
          
//             {filteredProducts.map((p) => (
//               <tr key={p._id} className="border-b">
//                 <td className="p-3">
//                   <img
//                     src={`${API_BASE_URL}${p.image_url}`}
//                     className="w-16 h-16 rounded object-cover"
//                   />
//                 </td>
//                 <td className="p-3">
//                   {p.name}
//                   <div className="text-xs text-gray-500">
//                     {p.isVegetarian ? "Veg" : "Non-Veg"}
//                   </div>
//                 </td>
//                 <td className="p-3">{p.category}</td>
//                 <td className="p-3">
//                   {p.pricing?.map((pr) => (
//                     <div key={pr.size}>
//                       {pr.size} – ₹{pr.price}
//                     </div>
//                   ))}
//                 </td>
//                 <td className="p-3">
//                   <button
//                     onClick={() => toggleAvailability(p._id)}
//                     className={`px-2 py-1 rounded-full text-xs ${
//                       p.isAvailable
//                         ? "bg-green-100 text-green-600"
//                         : "bg-red-100 text-red-600"
//                     }`}
//                   >
//                     {p.isAvailable ? "Available" : "Unavailable"}
//                   </button>
//                 </td>
//                 <td className="p-3">
//                   <button
//                     onClick={() => toggleBestSeller(p._id)}
//                     className={`px-2 py-1 rounded-full text-xs ${
//                       p.isBestSeller
//                         ? "bg-yellow-100 text-yellow-600"
//                         : "bg-gray-200 text-gray-600"
//                     }`}
//                   >
//                     <Star size={14} />
//                   </button>
//                 </td>
//                 <td className="p-3 flex gap-3 justify-center">
//                   <button
//                     onClick={() => {
//                       setSelectedProduct(p);
//                       setShowModal(true);
//                     }}
//                     className="text-blue-500"
//                   >
//                     <Pencil size={16} />
//                   </button>
//                   <button
//                     onClick={() => deleteProduct(p._id)}
//                     className="text-red-500"
//                   >
//                     <Trash2 size={16} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* ================= MODAL ================= */}
//       <ProductModal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         product={selectedProduct}
//         onSuccess={fetchProducts}
//       />
//     </div>
//   );
// };

// export default AdminProducts;
import { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";
import { Trash2, Star, Pencil } from "lucide-react";
import ProductModal from "./ProductModal";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= SEARCH & FILTER ================= */
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [vegFilter, setVegFilter] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");

  /* ================= MODAL ================= */
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [...new Set(products.map((p) => p.category))];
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

  /* ================= TOGGLES ================= */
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

  /* ================= DELETE ================= */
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

  /* ================= FILTER LOGIC ================= */
  const filteredProducts = products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (categoryFilter && p.category !== categoryFilter)
      return false;

    if (vegFilter !== "" && String(p.isVegetarian) !== vegFilter)
      return false;

    if (
      availabilityFilter !== "" &&
      String(p.isAvailable) !== availabilityFilter
    )
      return false;

    return true;
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= STATES ================= */
  if (loading)
    return <div className="p-6 text-center">Loading products…</div>;

  if (error)
    return <div className="p-6 text-center text-red-500">{error}</div>;

  /* ================= UI ================= */
  return (
    <div className="bg-white shadow rounded-xl p-4 sm:p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Products Management
        </h1>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setShowModal(true);
          }}
          className="px-4 py-2 bg-orange-500 text-white rounded"
        >
          + Add Product
        </button>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col lg:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full lg:w-64"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Categories</option>
          {[...new Set(products.map((p) => p.category))].map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={vegFilter}
          onChange={(e) => setVegFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Types</option>
          <option value="true">Veg</option>
          <option value="false">Non-Veg</option>
        </select>

        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">All Status</option>
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setCategoryFilter("");
            setVegFilter("");
            setAvailabilityFilter("");
          }}
          className="px-4 py-2 rounded-lg bg-gray-200"
        >
          Clear
        </button>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Pricing</th>
              <th className="p-3">Status</th>
              <th className="p-3">Best</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="p-3">
                  <img
                    src={`${API_BASE_URL}${p.image_url}`}
                    className="w-16 h-16 rounded object-cover"
                    alt={p.name}
                  />
                </td>
                <td className="p-3">
                  {p.name}
                  <div className="text-xs text-gray-500">
                    {p.isVegetarian ? "Veg" : "Non-Veg"}
                  </div>
                </td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">
                  {p.pricing?.map((pr) => (
                    <div key={pr.size}>
                      {pr.size} – ₹{pr.price}
                    </div>
                  ))}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => toggleAvailability(p._id)}
                    className={`px-2 py-1 rounded-full text-xs ${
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
                    className="px-2 py-1 rounded-full text-xs bg-gray-200"
                  >
                    <Star size={14} />
                  </button>
                </td>
                <td className="p-3 flex gap-3 justify-center">
                  <button
                    onClick={() => {
                      setSelectedProduct(p);
                      setShowModal(true);
                    }}
                    className="text-blue-500"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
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
                className="w-20 h-20 rounded object-cover"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">
                  {p.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {p.category} • {p.isVegetarian ? "Veg" : "Non-Veg"}
                </p>

                <div className="mt-2 text-sm text-gray-600">
                  {p.pricing?.map((pr) => (
                    <div key={pr.size}>
                      {pr.size} – ₹{pr.price}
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
                className="px-3 py-1 rounded-full text-xs bg-gray-200"
              >
                Best Seller
              </button>

              <button
                onClick={() => {
                  setSelectedProduct(p);
                  setShowModal(true);
                }}
                className="text-blue-500 text-xs"
              >
                Edit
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

      {/* ================= MODAL ================= */}
      <ProductModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        product={selectedProduct}
        onSuccess={fetchProducts}
        categories={categories}   
      />
    </div>
  );
};

export default AdminProducts;