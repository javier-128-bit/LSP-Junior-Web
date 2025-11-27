import { useNavigate } from "react-router-dom";

const HalamanLanding = () => {
  const navigate = useNavigate();
  return (
    <div class="flex flex-wrap">
      <div class="w-full sm:w-8/12 mb-10">
        <div class="container mx-auto h-full sm:p-10">
          <nav class="flex px-4 justify-between items-center">
            <div class="text-4xl font-bold">
              Perpustakan Arcadia<span class="text-green-700"></span>
            </div>
            <div>
              <img
                src="https://image.flaticon.com/icons/svg/497/497348.svg"
                alt=""
                class="w-8"
              />
            </div>
          </nav>
          <header class="container px-4 lg:flex mt-10 items-center h-full lg:mt-0">
            <div class="w-full">
              <h1 class="text-4xl lg:text-6xl font-bold">
                Temukan Banyak <span class="text-green-700">Buku</span> untuk
                dipinjam
              </h1>
              <div class="w-20 h-2 bg-green-700 my-4"></div>
              <p class="text-xl mb-10">
                Perpustakaan Arcadia Merupakan e-perpustakaan yang menyediakan
                banyak buku untuk dipinjam,apabila anda ingin meminjam dan
                melihat buku,anda bisa daftar pada tombol dibawah ini
              </p>
              <button
                class="bg-green-500 text-white text-2xl font-medium px-4 py-2 rounded shadow"
                onClick={() => navigate("/register")}
              >
                Daftar Disini
              </button>
            </div>
          </header>
        </div>
      </div>
      <img
        src="https://unair.ac.id/wp-content/uploads/2024/04/taman-depan-perpustakaan-edit-1024x576.webp"
        alt="Leafs"
        class="w-full h-48 object-cover sm:h-screen sm:w-4/12"
      />
    </div>
  );
};

export default HalamanLanding;
