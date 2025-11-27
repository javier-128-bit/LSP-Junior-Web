import axios from "axios";
const api = import.meta.env.VITE_APP_PORT;

const createPeminjaman = async (bukuIds) => {
  const res = await axios.post(`${api}/peminjaman`, bukuIds);
  return res.data;
};

const getPeminjamanUser = async () => {
  const res = await axios.get(`${api}/peminjaman/id`);
  return res.data;
};

const peminjamanAPI = {
  getPeminjamanUser,
  createPeminjaman,
};

export default peminjamanAPI;
