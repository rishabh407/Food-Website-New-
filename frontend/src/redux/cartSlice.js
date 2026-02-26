import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Items: [],
  totalsum: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const itemId = item._id || item.id; // Support both naming conventions

      // Check for existing item with same id AND size
      const existing = state.Items.find(
        i => (i._id === itemId || i.id === itemId) && i.size === item.size
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        // Ensure the new item stored in state has all necessary badge info
        state.Items.push({ 
          ...item, 
          _id: itemId, 
          id: itemId,
          quantity: 1 
        });
      }

      state.totalsum = state.Items.reduce(
        (acc, curr) => acc + curr.price * curr.quantity,
        0
      );
    },

    setCartFromBackend: (state, action) => {
      state.Items = action.payload.items.map((item) => ({
        _id: item.product._id,
        id: item.product._id, // Add id for frontend consistency
        name: item.product.name,
        image_url: item.product.image_url,
        size: item.size,
        price: item.price,
        quantity: item.quantity,
        isVegetarian: item.product.isVegetarian,
        isBestSeller: item.product.isBestSeller,
      }));
      state.totalsum = action.payload.totalsum;
    },

    removeFromCart: (state, action) => {
      const item = action.payload;
      const itemId = item._id || item.id;
      
      const existing = state.Items.find(
        i => (i._id === itemId || i.id === itemId) && i.size === item.size
      );

      if (!existing) return;

      if (existing.quantity > 1) {
        existing.quantity -= 1;
      } else {
        state.Items = state.Items.filter(
          i => !((i._id === itemId || i.id === itemId) && i.size === item.size)
        );
      }

      state.totalsum = state.Items.reduce(
        (acc, curr) => acc + curr.price * curr.quantity,
        0
      );
    },

    clearCart: (state) => {
      state.Items = [];
      state.totalsum = 0;
    },
  },
});

export const { addToCart, removeFromCart, setCartFromBackend, clearCart } = cartSlice.actions;
export default cartSlice.reducer;