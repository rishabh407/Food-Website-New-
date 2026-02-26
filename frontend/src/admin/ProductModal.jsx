import { useEffect, useState } from "react";
import api, { API_BASE_URL } from "../api/axiosInstance";

const EMPTY_FORM = {
  name: "",
  description: "",
  category: "",
  prepTime: 15,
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
      setForm({
        name: product.name || "",
        description: product.description || "",
        category: product.category || "",
        prepTime: Number(product.prepTime) || 15,
        isVegetarian: Boolean(product.isVegetarian),
        isBestSeller: Boolean(product.isBestSeller),
        pricing:
          product.pricing?.length > 0
            ? product.pricing
            : [{ size: "Regular", price: "" }],
      });

      setImagePreview(product.image_url || "");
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
      formData.append("description", form.description);
      formData.append("category", form.category);
      formData.append("prepTime", Number(form.prepTime));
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
      <div className="bg-white w-full max-w-lg rounded-xl p-6 overflow-y-auto max-h-[90vh]">
        <h2 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />

          <textarea
            name="description"
            placeholder="Product description"
            value={form.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows={3}
          />

          <input
            type="number"
            name="prepTime"
            placeholder="Preparation time (minutes)"
            value={form.prepTime}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            min={0}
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

          {imagePreview && (
  <img
    src={
      imagePreview.startsWith("blob:")
        ? imagePreview
        : `${API_BASE_URL}${imagePreview}`
    }
    alt="Preview"
    className="w-24 h-24 object-cover rounded mb-2"
  />
)}
          <input type="file" accept="image/*" onChange={handleImageChange} />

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
                    className="text-red-500"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addPriceRow}
              className="text-sm text-blue-500 cursor-pointer"
            >
              + Add price
            </button>
          </div>

          {/* CHECKBOXES */}
          <div className="flex gap-6">
            <label>
              <input
                type="checkbox"
                name="isVegetarian"
                checked={form.isVegetarian}
                onChange={handleChange}
              />
              Veg
            </label>

            <label>
              <input
                type="checkbox"
                name="isBestSeller"
                checked={form.isBestSeller}
                onChange={handleChange}
              />
              Best Seller
            </label>
          </div>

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
              className="px-4 py-2 bg-orange-500 text-white rounded"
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