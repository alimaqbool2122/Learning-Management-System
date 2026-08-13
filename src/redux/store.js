import { configureStore } from "@reduxjs/toolkit";
import courseFiltersReducer from "@/redux/services/courseFiltersSlice";
import cartReducer from "@/redux/services/cartSlice";
import wishlistReducer from "@/redux/services/wishlistSlice";

export const store = configureStore({
  reducer: {
    courseFilters: courseFiltersReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});
