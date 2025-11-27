import { create } from "zustand";

const useKeranjangStore = create((set) => ({
  keranjang: [],

  tambahBuku: (buku) =>
    set((state) => {
      const sudahAda = state.keranjang.some((item) => item._id === buku._id);
      if (sudahAda) return state;
      return { keranjang: [...state.keranjang, buku] };
    }),

  hapusBuku: (id) =>
    set((state) => ({
      keranjang: state.keranjang.filter((item) => item._id !== id),
    })),

  clearKeranjang: () => set({ keranjang: [] }),
}));

export default useKeranjangStore;
