import Navbar from "../../../component/home/navbar";
import useKeranjangStore from "../../../store/useKeranjangStore";
import peminjamanAPI from "../../hooks/usePeminjaman";
import { useState } from "react";

const HalamanKeranjang = () => {
  const { keranjang, hapusBuku, clearKeranjang } = useKeranjangStore();
  const [loading, setLoading] = useState(false);

  const handleKonfirmasi = async () => {
    if (keranjang.length === 0) return alert("Keranjang kosong");

    setLoading(true);

    const bukuIds = keranjang.map((b) => b._id);

    try {
      const res = await peminjamanAPI.createPeminjaman({ bukuIds });
      alert("Peminjaman berhasil!");
      clearKeranjang();
    } catch (err) {
      alert("Gagal konfirmasi peminjaman");
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar book={1} />

      <div className="p-10">
        <h1 className="text-2xl font-bold mb-5">Keranjang Buku</h1>

        <button
          onClick={handleKonfirmasi}
          disabled={loading}
          className="mb-5 bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Memproses..." : "Konfirmasi Semua Peminjaman"}
        </button>

        <table className="w-full border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Foto</th>
              <th className="border p-2">Judul</th>
              <th className="border p-2">Penulis</th>
              <th className="border p-2">Penerbit</th>
              <th className="border p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {keranjang.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  Keranjang kosong
                </td>
              </tr>
            ) : (
              keranjang.map((buku) => (
                <tr key={buku._id}>
                  <td className="border p-2">
                    <img src={buku.fotoBuku} width={50} />
                  </td>
                  <td className="border p-2">{buku.judul}</td>
                  <td className="border p-2">{buku.penulis}</td>
                  <td className="border p-2">{buku.penerbit}</td>
                  <td className="border p-2">
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded"
                      onClick={() => hapusBuku(buku._id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default HalamanKeranjang;
