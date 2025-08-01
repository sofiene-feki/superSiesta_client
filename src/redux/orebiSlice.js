import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = {
  userInfo: null,
  error: null,
  products: [],
  filters: {
    brand: [],
    category: [],
    color: [],
    subCategory: [],
  },
  viewMode: "grid", // default view mode
};

export const orebiSlice = createSlice({
  name: "orebi",
  initialState,
  reducers: {
    setUser: (state, action) => {
      const { uid, email } = action.payload;
      state.userInfo = { uid, email };
    },
    setError: (state, action) => {
      state.error = action.payload;
      toast.error(action.payload);
    },
    clearUser: (state) => {
      state.userInfo = null;
    },
    addToCart: (state, action) => {
      const newItem = action.payload;

      const existingIndex = state.products.findIndex(
        (item) => item._id === newItem._id
      );

      if (existingIndex !== -1) {
        // Update the item with new options and quantity
        state.products[existingIndex] = {
          ...state.products[existingIndex],
          ...newItem,
        };
      } else {
        state.products.push(newItem);
      }

      toast.success(`${newItem.Title} a été ajouté au panier.`);
    },
    updateCartItem: (state, action) => {
      const { _id, updatedData } = action.payload;

      const existingIndex = state.products.findIndex(
        (item) => item._id === _id
      );

      if (existingIndex !== -1) {
        state.products[existingIndex] = {
          ...state.products[existingIndex],
          ...updatedData,
        };

        toast.success(`${updatedData.Title} a été mis à jour dans le panier.`);
      }
    },

    increaseQuantity: (state, action) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item) {
        item.quantity++;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item.quantity === 1) {
        item.quantity = 1;
      } else {
        item.quantity--;
      }
    },
    deleteItem: (state, action) => {
      state.products = state.products.filter(
        (item) => item._id !== action.payload
      );
      toast.error("Product removed from cart");
    },
    resetCart: (state) => {
      state.products = [];
    },
    toggleViewMode: (state) => {
      state.viewMode = state.viewMode === "grid" ? "list" : "grid";
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    toggleFilter: (state, action) => {
      const { filterType, filterValue } = action.payload;
      const filterList = state.filters[filterType];

      if (filterList.includes(filterValue)) {
        state.filters[filterType] = filterList.filter(
          (value) => value !== filterValue
        );
      } else {
        state.filters[filterType].push(filterValue);
      }
    },
    setFilter: (state) => {
      state.filters = initialState.filters;
    },
    removeFilter: (state, action) => {
      const { filterType, filterValue } = action.payload;
      state.filters[filterType] = state.filters[filterType].filter(
        (value) => value !== filterValue
      );
    },
  },
});

export const {
  setUser,
  setError,
  clearUser,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  deleteItem,
  resetCart,
  toggleViewMode,
  setViewMode,
  toggleFilter,
  setFilter,
  removeFilter,
  updateCartItem,
} = orebiSlice.actions;

export default orebiSlice.reducer;
