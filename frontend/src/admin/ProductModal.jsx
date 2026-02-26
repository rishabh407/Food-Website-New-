import { useEffect, useState } from "react";
import api from "../api/axiosInstance";

const EMPTY_FORM = {
  name: "",
  category: "",
  isVegetarian: true,
  isBestSeller: false,
  image_url: "",
  pricing: [{ size: "Regular", price: "" }],
};

const ProductModal = ({ isOpen, onClose, product, onSuccess }) => {
  const isEdit = Boolean(product);

  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  /* ================= PREFILL / RESET ================= */
  useEffect(() => {
    if (isEdit) {
      // Remove fields that should NOT be sent in update
      const { _id, createdAt, updatedAt, __v, ...cleanProduct } = product;
      setForm({
        ...cleanProduct,
        pricing: cleanProduct.pricing?.length
          ? cleanProduct.pricing
          : [{ size: "Regular", price: "" }],
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [product, isEdit]);

  /* ================= HANDLE CHANGE ================= */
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

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.category) {
      alert("Name and Category are required");
      return;
    }

    try {
      setSaving(true);

      if (isEdit) {
        await api.put(`/admin/products/${product._id}`, form);
      } else {
        await api.post("/admin/products", form);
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

        <form onSubmit={handleSubmit} className="space-y-3">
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
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />

          {/* IMAGE */}
          <input
            name="image_url"
            placeholder="Image URL"
            value={form.image_url}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />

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
          <div className="flex gap-6 pt-2">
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
              disabled={saving}
              className="px-4 py-2 bg-orange-500 text-white rounded disabled:opacity-60"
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