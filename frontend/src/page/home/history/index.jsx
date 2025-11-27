import { useEffect, useState } from "react";
import Navbar from "../../../component/home/navbar";
import peminjamanAPI from "../../hooks/usePeminjaman";

const HalamanHistory = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await peminjamanAPI.getPeminjamanUser();

      // res = { success: true, peminjaman: [...] }
      setData(res.peminjaman || res);
    } catch (e) {
      console.log("Gagal fetch history:", e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <>
      <Navbar book={2} />

      <div className="p-10">
        <h1 className="text-2xl font-bold mb-5">History Peminjaman</h1>

        {loading ? (
          <p>Sedang memuat...</p>
        ) : data.length === 0 ? (
          <p>Tidak ada riwayat peminjaman.</p>
        ) : (
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Tanggal Pesan</th>
                <th className="border p-2">Buku</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Wajib Kembali</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item._id}>
                  <td className="border p-2">
                    {new Date(item.tanggal_pesan).toLocaleDateString()}
                  </td>

                  <td className="border p-2 text-black">
                    {item.buku.map((b) => (
                      <p key={b._id}>{b.judul}</p>
                    ))}
                  </td>

                  <td className="border p-2 capitalize">
                    {item.status_peminjaman}
                  </td>

                  <td className="border p-2">
                    {new Date(item.tanggal_wajibKembali).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default HalamanHistory;
