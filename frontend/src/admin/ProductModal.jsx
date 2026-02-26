// import { useEffect, useState } from "react";
// import api from "../api/axiosInstance";

// const EMPTY_FORM = {
//   name: "",
//   category: "",
//   isVegetarian: true,
//   isBestSeller: false,
//   pricing: [{ size: "Regular", price: "" }],
// };

// const ProductModal = ({ isOpen, onClose, product, onSuccess }) => {
//   const isEdit = Boolean(product);

//   const [form, setForm] = useState(EMPTY_FORM);
//   const [imageFile, setImageFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");
//   const [saving, setSaving] = useState(false);

//   /* ================= PREFILL FOR EDIT ================= */
//   useEffect(() => {
//     if (isEdit && product) {
//       const { _id, createdAt, updatedAt, __v, image_url, ...clean } =
//         product;

//       setForm({
//         ...clean,
//         pricing: clean.pricing?.length
//           ? clean.pricing
//           : [{ size: "Regular", price: "" }],
//       });

//       setImagePreview(image_url || "");
//       setImageFile(null);
//     } else {
//       setForm(EMPTY_FORM);
//       setImagePreview("");
//       setImageFile(null);
//     }
//   }, [product, isEdit]);

//   /* ================= HANDLE INPUT ================= */
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   /* ================= PRICING ================= */
//   const updatePricing = (index, field, value) => {
//     setForm((prev) => {
//       const updated = [...prev.pricing];
//       updated[index] = { ...updated[index], [field]: value };
//       return { ...prev, pricing: updated };
//     });
//   };

//   const addPriceRow = () => {
//     setForm((prev) => ({
//       ...prev,
//       pricing: [...prev.pricing, { size: "", price: "" }],
//     }));
//   };

//   const removePriceRow = (index) => {
//     setForm((prev) => ({
//       ...prev,
//       pricing: prev.pricing.filter((_, i) => i !== index),
//     }));
//   };

//   /* ================= IMAGE ================= */
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setImageFile(file);
//     setImagePreview(URL.createObjectURL(file));
//   };

//   /* ================= SUBMIT ================= */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.name || !form.category) {
//       alert("Name and category are required");
//       return;
//     }

//     try {
//       setSaving(true);

//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("category", form.category);
//       formData.append("isVegetarian", form.isVegetarian);
//       formData.append("isBestSeller", form.isBestSeller);
//       formData.append("pricing", JSON.stringify(form.pricing));

//       if (imageFile) {
//         formData.append("image", imageFile); // 👈 IMPORTANT
//       }

//       if (isEdit) {
//         await api.put(`/admin/products/${product._id}`, formData);
//       } else {
//         await api.post("/admin/products", formData);
//       }

//       onSuccess();
//       onClose();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save product");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-3">
//       <div className="bg-white w-full max-w-lg rounded-xl p-6">
//         <h2 className="text-lg font-semibold mb-4">
//           {isEdit ? "Edit Product" : "Add Product"}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-3">
//           {/* NAME */}
//           <input
//             name="name"
//             placeholder="Product name"
//             value={form.name}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded"
//             required
//           />

//           {/* CATEGORY */}
//           <input
//             name="category"
//             placeholder="Category"
//             value={form.category}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded"
//             required
//           />

//           {/* IMAGE */}
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Product Image
//             </label>

//             {imagePreview && (
//               <img
//                 src={imagePreview}
//                 alt="Preview"
//                 className="w-24 h-24 object-cover rounded mb-2"
//               />
//             )}

//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleImageChange}
//             />
//           </div>

//           {/* PRICING */}
//           <div>
//             <p className="font-medium mb-1">Pricing</p>
//             {form.pricing.map((p, i) => (
//               <div key={i} className="flex gap-2 mb-2">
//                 <input
//                   placeholder="Size"
//                   value={p.size}
//                   onChange={(e) =>
//                     updatePricing(i, "size", e.target.value)
//                   }
//                   className="border px-2 py-1 rounded w-1/2"
//                   required
//                 />
//                 <input
//                   type="number"
//                   placeholder="Price"
//                   value={p.price}
//                   onChange={(e) =>
//                     updatePricing(i, "price", e.target.value)
//                   }
//                   className="border px-2 py-1 rounded w-1/2"
//                   required
//                 />

//                 {form.pricing.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => removePriceRow(i)}
//                     className="text-red-500 text-sm"
//                   >
//                     ✕
//                   </button>
//                 )}
//               </div>
//             ))}
//             <button
//               type="button"
//               onClick={addPriceRow}
//               className="text-sm text-blue-500"
//             >
//               + Add price
//             </button>
//           </div>

//           {/* CHECKBOXES */}
//           <div className="flex gap-6">
//             <label className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="isVegetarian"
//                 checked={form.isVegetarian}
//                 onChange={handleChange}
//               />
//               Veg
//             </label>

//             <label className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="isBestSeller"
//                 checked={form.isBestSeller}
//                 onChange={handleChange}
//               />
//               Best Seller
//             </label>
//           </div>

//           {/* ACTIONS */}
//           <div className="flex justify-end gap-2 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 bg-gray-200 rounded"
//               disabled={saving}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="px-4 py-2 bg-orange-500 text-white rounded"
//               disabled={saving}
//             >
//               {saving ? "Saving..." : isEdit ? "Update" : "Add"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ProductModal;

import { useEffect, useState } from "react";
import api from "../api/axiosInstance";

const EMPTY_FORM = {
  name: "",
  category: "",
  isVegetarian: true,
  isBestSeller: false,
  pricing: [{ size: "Regular", price: "" }],
};

const ProductModal = ({
  isOpen,
  onClose,
  product,
  onSuccess,
  categories = [],
}) => {
  const isEdit = Boolean(product);

  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [saving, setSaving] = useState(false);

  /* ================= PREFILL / RESET ================= */
  useEffect(() => {
    if (isEdit && product) {
      const {
        _id,
        createdAt,
        updatedAt,
        __v,
        image_url,
        ...clean
      } = product;

      setForm({
        ...clean,
        pricing: clean.pricing?.length
          ? clean.pricing
          : [{ size: "Regular", price: "" }],
      });

      setImagePreview(image_url || "");
      setImageFile(null);
      setIsNewCategory(false);
    } else {
      setForm(EMPTY_FORM);
      setImagePreview("");
      setImageFile(null);
      setIsNewCategory(false);
    }
  }, [product, isEdit]);

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* ================= PRICING ================= */
  const updatePricing = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.pricing];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, pricing: updated };
    });
  };

  const addPriceRow = () => {
    setForm((prev) => ({
      ...prev,
      pricing: [...prev.pricing, { size: "", price: "" }],
    }));
  };

  const removePriceRow = (index) => {
    setForm((prev) => ({
      ...prev,
      pricing: prev.pricing.filter((_, i) => i !== index),
    }));
  };

  /* ================= IMAGE ================= */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.category) {
      alert("Name and category are required");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("isVegetarian", form.isVegetarian);
      formData.append("isBestSeller", form.isBestSeller);
      formData.append("pricing", JSON.stringify(form.pricing));

      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (isEdit) {
        await api.put(`/admin/products/${product._id}`, formData);
      } else {
        await api.post("/admin/products", formData);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-3">
      <div className="bg-white w-full max-w-lg rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NAME */}
          <input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />

          {/* CATEGORY */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Category
            </label>

            <select
              value={isNewCategory ? "__new__" : form.category}
              onChange={(e) => {
                if (e.target.value === "__new__") {
                  setIsNewCategory(true);
                  setForm((prev) => ({ ...prev, category: "" }));
                } else {
                  setIsNewCategory(false);
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }));
                }
              }}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select Category</option>

              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}

              <option value="__new__">+ Add New Category</option>
            </select>

            {isNewCategory && (
              <input
                type="text"
                placeholder="Enter new category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
                className="w-full border px-3 py-2 rounded mt-2"
                required
              />
            )}
          </div>

          {/* IMAGE */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Image
            </label>

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded mb-2"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* PRICING */}
          <div>
            <p className="font-medium mb-1">Pricing</p>

            {form.pricing.map((p, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  placeholder="Size"
                  value={p.size}
                  onChange={(e) =>
                    updatePricing(i, "size", e.target.value)
                  }
                  className="border px-2 py-1 rounded w-1/2"
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={p.price}
                  onChange={(e) =>
                    updatePricing(i, "price", e.target.value)
                  }
                  className="border px-2 py-1 rounded w-1/2"
                  required
                />

                {form.pricing.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePriceRow(i)}
                    className="text-red-500 text-sm"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addPriceRow}
              className="text-sm text-blue-500"
            >
              + Add price
            </button>
          </div>

          {/* CHECKBOXES */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isVegetarian"
                checked={form.isVegetarian}
                onChange={handleChange}
              />
              Veg
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isBestSeller"
                checked={form.isBestSeller}
                onChange={handleChange}
              />
              Best Seller
            </label>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded"
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-orange-500 text-white rounded disabled:opacity-60"
              disabled={saving}
            >
              {saving ? "Saving..." : isEdit ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;