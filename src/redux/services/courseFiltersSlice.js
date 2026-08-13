import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedIds: [],
};

const courseFiltersSlice = createSlice({
  name: "courseFilters",
  initialState,
  reducers: {
    toggleFilter: (state, action) => {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter((item) => item !== id)
        : [...state.selectedIds, id];
    },
    clearFilters: (state) => {
      state.selectedIds = [];
    },
  },
});

export const { toggleFilter, clearFilters } = courseFiltersSlice.actions;
export default courseFiltersSlice.reducer;
