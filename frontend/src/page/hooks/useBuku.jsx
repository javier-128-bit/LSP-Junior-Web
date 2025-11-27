import axios from "axios";
const api = import.meta.env.VITE_APP_PORT;

const getAllBook = async () => {
  const res = await axios.get(`${api}/buku`);
  const data = res.data.allBuku;
  return data;
};

export default getAllBook;
