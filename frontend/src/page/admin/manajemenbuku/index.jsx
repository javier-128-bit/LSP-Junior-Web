import { useEffect, useState } from "react";
import apiAdmin from "../../hooks/useAdmin";
import NavbarAdmin from "../../../component/admin/navbar";

const DaftarBukuAdmin = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const res = await apiAdmin.getPeminjamanSeluruh();
    setData(res || []);
    setLoading(false);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    const res = await apiAdmin.updateStatusPeminjaman(id, newStatus);
    if (res) {
      alert("Status berhasil diupdate!");
      fetchData();
    }
  };

  const handleUpdateStatusTolak = async (id, newStatus) => {
    const res = await apiAdmin.updateStatusPeminjaman(id, newStatus);
    if (res) {
      alert("Status berhasil diupdate!");
      fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p className="text-center py-5">Loading...</p>;

  return (
    <div className="p-5">
      <NavbarAdmin />
      <h1 className="text-2xl font-bold mb-4 mt-10">Daftar Peminjaman</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Peminjam</th>
            <th className="border p-2">Buku</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td className="border p-2">{item.peminjam?.nama}</td>
              <td className="border p-2">
                {item.buku?.map((b) => b.judul).join(", ")}
              </td>
              <td className="border p-2 capitalize">
                {item.status_peminjaman}
              </td>
              <td className="border p-2 text-center">
                {item.status_peminjaman === "diproses" ? (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(item._id, "disetujui")}
                      className="px-3 py-1 bg-green-600 text-white rounded mr-2"
                    >
                      Setujui
                    </button>

                    <button
                      onClick={() =>
                        handleUpdateStatusTolak(item._id, "ditolak")
                      }
                      className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                      Tolak
                    </button>
                  </>
                ) : item.status_peminjaman === "ditolak" ? (
                  <button
                    className="px-3 py-1 bg-red-600 text-white rounded"
                    disabled
                  >
                    Ditolak
                  </button>
                ) : (
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded"
                    disabled
                  >
                    Sedang Berjalan
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DaftarBukuAdmin;
