import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: [] },
  reducers: {
    toggleWishlistItem: (state, { payload }) => {
      const idx = state.items.findIndex((i) => i.id === payload.id);
      idx >= 0 ? state.items.splice(idx, 1) : state.items.push(payload);
    },
    removeFromWishlist: (state, { payload }) => {
      state.items = state.items.filter((i) => i.id !== payload);
    },
  },
});

export const { toggleWishlistItem, removeFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
