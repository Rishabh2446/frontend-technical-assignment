import { create } from "zustand";
import api from "@/services/api";

const useUserStore = create((set) => ({
  users: [],
  loading: false,

  
  fetchUsers: async (page = 1) => {
  try {
    const limit = 10;

    const skip = (page - 1) * limit;

    const response = await api.get(
      `/users?limit=${limit}&skip=${skip}`
    );

    set({
      users: response.data.users,
    });
  } catch (error) {
    console.error(error);
  }
},
  searchUsers: async (query) => {
  try {
    set({ loading: true });

    const response = await api.get(
      `/users/search?q=${query}`
    );

    set({
      users: response.data.users,
      loading: false,
    });
  } catch (error) {
    console.error(error);

    set({ loading: false });
  }
},
fetchUserById: async (id) => {
  try {
    const response = await api.get(
      `/users/${id}`
    );

    return response.data;
  } catch (error) {
    console.error(error);
  }
},
}));


export default useUserStore;