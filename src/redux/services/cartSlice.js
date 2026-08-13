import { createSlice } from "@reduxjs/toolkit";

const initialState = { cartItems: [], giftCourse: null };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const id = item.id ?? item._id;
      if (!state.cartItems.some((i) => (i.id ?? i._id) === id)) {
        state.cartItems.push({ ...item, quantity: item.quantity || 1 });
      }
    },
    removeFromCart: (state, action) => {
      const targetId =
        typeof action.payload === "object"
          ? (action.payload.id ?? action.payload._id)
          : action.payload;
      state.cartItems = state.cartItems.filter(
        (i) => (i.id ?? i._id) !== targetId,
      );
    },
    setGiftCourse: (state, action) => {
      state.giftCourse = action.payload;
    },
    removeGiftCourse: (state, action) => {
      state.giftCourse = null;
    },
  },
});

export const { addToCart, removeFromCart, setGiftCourse, removeGiftCourse } =
  cartSlice.actions;
export default cartSlice.reducer;
