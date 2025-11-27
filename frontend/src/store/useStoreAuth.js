import { create } from "zustand";
import axios from "axios";
axios.defaults.withCredentials = true;
const api = import.meta.env.VITE_APP_PORT;

const useStoreAuth = create((set) => ({
  authPeminjam: null,
  authAdmin: null,
  isLogin: false,
  isRegister: false,

  checkAuthAdmin: async () => {
    try {
      const res = await axios.get(`${api}/authAdmin/check`);
      set({ authAdmin: res.data, authPeminjam: null });
      return { success: true };
    } catch (e) {
      console.log(e.message);
      return { success: false };
    }
  },

  checkAuthPeminjam: async () => {
    try {
      const res = await axios.get(`${api}/authPeminjam/check`);
      set({ authAdmin: null, authPeminjam: res.data });
      return { success: true };
    } catch (e) {
      console.log(e.message);
      return { success: false };
    }
  },

  loginPeminjam: async (formData) => {
    set({ isLogin: true });
    try {
      const res = await axios.post(`${api}/authPeminjam/login`, formData);
      set({ authAdmin: null, authPeminjam: res.data });
      return { success: true };
    } catch (e) {
      console.log(e.message);
      return { success: false };
    } finally {
      set({ isLogin: false });
    }
  },

  loginAdmin: async (formData) => {
    set({ isLogin: true });
    try {
      const res = await axios.post(`${api}/authAdmin/login`, formData);
      set({ authAdmin: res.data, authPeminjam: null });
      return { success: true };
    } catch (e) {
      console.log(e.message);
      return { success: false };
    } finally {
      set({ isLogin: false });
    }
  },

  registerPeminjam: async (formData) => {
    set({ isRegister: true });
    try {
      const res = await axios.post(`${api}/authPeminjam/signup`, formData);
      set({ authAdmin: null, authPeminjam: res.data });
      return { success: true };
    } catch (e) {
      console.log(e.message);
      return { success: false };
    } finally {
      set({ isLogin: false });
    }
  },

  logoutPeminjam: async () => {
    try {
      await axios.post(`${api}/authPeminjam/logout`);
      set({ authPeminjam: null });
    } catch (e) {
      console.log(e.message);
    }
  },

  logoutAdmin: async () => {
    try {
      await axios.post(`${api}/authAdmin/logout`);
      set({ authPeminjam: null });
    } catch (e) {
      console.log(e.message);
    }
  },
}));

export default useStoreAuth;
