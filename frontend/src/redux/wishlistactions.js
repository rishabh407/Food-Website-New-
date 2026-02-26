import api from "../api/axiosInstance";
import {
  addToWishlist,
  clearWishlist,
  removeFromWishlist,
  setWishlistFromBackend,
} from "./wishlistSlice";

// ADD TO WISHLIST
export const wishlistAsync = (item) => async (dispatch) => {
  try {
    await api.post("/wishlist/add", {
      productId: item.id,
      size: item.size,
    });

    // Optimistic UI update
    dispatch(addToWishlist(item));
  } catch (error) {
    console.error("Add to wishlist failed", error);
  }
};

// FETCH WISHLIST
export const fetchWishlistAsync = () => async (dispatch) => {
  try {
    const res = await api.get("/wishlist");
    dispatch(setWishlistFromBackend(res.data));
  } catch (error) {
    console.error("Failed to fetch wishlist", error);
  }
};

// REMOVE FROM WISHLIST
export const removeFromWishlistAsync = (item) => async (dispatch) => {
  try {
    await api.post("/wishlist/remove", {
      productId: item.id,
      size: item.size,
    });

    dispatch(removeFromWishlist(item));
  } catch (error) {
    console.error("Remove from wishlist failed", error);
  }
};

// CLEAR WISHLIST
export const clearWishlistAsync = () => async (dispatch) => {
  try {
    await api.delete("/wishlist/clear");
    dispatch(clearWishlist());
  } catch (error) {
    console.error("Clear wishlist failed", error);
  }
};