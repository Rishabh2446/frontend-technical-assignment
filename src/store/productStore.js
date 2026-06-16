import { create } from "zustand";
import api from "@/services/api";

const useProductStore = create((set) => ({
  products: [],
  loading: false,

  fetchProducts: async (page = 1) => {
    try {
      const limit = 10;
      const skip = (page - 1) * limit;

      const response = await api.get(
        `/products?limit=${limit}&skip=${skip}`
      );

      set({
        products: response.data.products,
      });
    } catch (error) {
      console.error(error);
    }
  },

  
  searchProducts: async (query) => {
    try {
      const response = await api.get(
        `/products/search?q=${query}`
      );

      set({
        products: response.data.products,
      });
    } catch (error) {
      console.error(error);
    }
  },

  fetchProductById: async (id) => {
  try {
    const response = await api.get(
      `/products/${id}`
    );

    return response.data;
  } catch (error) {
    console.error(error);
  }
},
}));

export default useProductStore;