import Navbar from "../../../component/home/navbar";
import getAllBook from "../../hooks/useBuku";
import { useState, useEffect } from "react";
import useKeranjangStore from "../../../store/useKeranjangStore";

const HalamanPeminjaman = () => {
  const [data, setData] = useState([]);

  const { keranjang, tambahBuku, hapusBuku } = useKeranjangStore();

  const fetchData = async () => {
    const res = await getAllBook();
    setData(res || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleKeranjang = (buku) => {
    const sudah = keranjang.some((item) => item._id === buku._id);
    if (sudah) hapusBuku(buku._id);
    else tambahBuku(buku);
  };

  return (
    <>
      <Navbar book={0} />
      <div className="flex items-center justify-center w-screen min-h-screen p-10">
        <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-2 max-w-6xl">
          {data.map((d, key) => {
            const sudahPinjam = keranjang.some((item) => item._id === d._id);
            return (
              <div
                key={key}
                className="flex flex-col bg-gray-200 rounded-lg p-4 m-2"
              >
                <img src={d.fotoBuku} alt="foto" className="w-full h-full" />
                <div className="flex flex-col items-start mt-4">
                  <h4 className="text-xl font-semibold">{d.judul}</h4>
                  <p className="text-sm">
                    {d.penulis} - {d.penerbit}
                  </p>

                  <button
                    className={`p-2 rounded text-xs font-medium mt-3 uppercase ${
                      sudahPinjam ? "bg-red-400" : "bg-gray-400"
                    }`}
                    onClick={() => toggleKeranjang(d)}
                  >
                    {sudahPinjam ? "Batalkan" : "Pinjam"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HalamanPeminjaman;
