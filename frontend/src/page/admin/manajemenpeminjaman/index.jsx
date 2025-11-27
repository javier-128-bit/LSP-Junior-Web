import NavbarAdmin from "../../../component/admin/navbar";

const HalamanManjemenBuku = () => {
  return (
    <>
      <NavbarAdmin />
      <div class="mx-14 mt-10 border-2 border-blue-400 rounded-lg">
        <div class="mt-10 text-center font-bold">Arcadia</div>
        <div class="mt-3 text-center text-4xl font-bold">Tambahkan Buku</div>
        <div class="p-8">
          <div class="flex gap-4">
            <input
              type="Name"
              name="name"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Nama"
            />
            <input
              type="text"
              name="email"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Username"
            />
          </div>
          <div class="my-6 flex gap-4">
            <input
              type="text"
              name="email"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Foto"
            />
            <input
              name="email"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Pengarang"
            />
          </div>
          <div class="my-6 flex gap-4">
            <input
              type="text"
              name="email"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Penerbit"
            />
            <input
              name="email"
              class="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 placeholder-slate-400 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"
              placeholder="Tanggal Terbit"
            />
          </div>
          <div class="text-center mt-10">
            <a class="cursor-pointer rounded-lg bg-blue-700 px-8 py-5 text-sm font-semibold text-white">
              Tambah Buku
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default HalamanManjemenBuku;
