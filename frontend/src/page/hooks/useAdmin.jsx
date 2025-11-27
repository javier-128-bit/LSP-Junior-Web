import axios from "axios";
const api = import.meta.env.VITE_APP_PORT;

const getPeminjamanSeluruh = async () => {
  try {
    const res = await axios.get(`${api}/peminjaman`);
    return res.data.allPeminjaman || [];
  } catch (error) {
    console.error("Error fetch peminjaman:", error);
    return [];
  }
};

// UPDATE STATUS PEMINJAMAN
const updateStatusPeminjaman = async (id, status) => {
  try {
    const res = await axios.patch(`${api}/peminjaman/${id}`, {
      status_peminjaman: status,
      tanggal_kembali: null,
    });
    return res.data;
  } catch (error) {
    console.error("Error update peminjaman:", error);
    return null;
  }
};

const apiAdmin = { getPeminjamanSeluruh, updateStatusPeminjaman };

export default apiAdmin;
