import { useState } from "react";
import useStoreAuth from "../../../store/useStoreAuth";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const registerPeminjam = useStoreAuth((state) => state.registerPeminjam);
  const isLogin = useStoreAuth((state) => state.isLogin);
  const [formData, setFormData] = useState({
    nama: "",
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerPeminjam(formData);
    if (!res.success) {
      alert("Invalid Format");
    }
  };

  return (
    <div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 dark:from-gray-900 dark:to-gray-800">
      <div class="w-full max-w-md overflow-hidden rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800">
        <div class="mb-8 text-center">
          <h2 class="mt-4 text-3xl font-bold text-gray-800 dark:text-white">
            Silahkan Daftar Disini
          </h2>
          <p class="mt-2 text-gray-600 dark:text-gray-300"></p>
        </div>

        <form class="space-y-6" onSubmit={handleSubmit}>
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Nama
            </label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"></div>
              <input
                type="text"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                class="block w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pr-4 pl-5 text-gray-900 focus:border-violet-500 focus:ring-violet-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-violet-500 dark:focus:ring-violet-500"
                placeholder="Mochamad Javier Elsyera"
                required
              />
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Username
            </label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"></div>
              <input
                type="email"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                class="block w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pr-4 pl-5 text-gray-900 focus:border-violet-500 focus:ring-violet-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-violet-500 dark:focus:ring-violet-500"
                placeholder="Javier@example.com"
                required
              />
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Password
              </label>
            </div>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"></div>
              <input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                class="block w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pr-4 pl-5 text-gray-900 focus:border-violet-500 focus:ring-violet-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-violet-500 dark:focus:ring-violet-500"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full transform rounded-lg bg-green-700 px-4 py-3 font-medium text-white shadow-md transition duration-300 hover:from-violet-700 hover:to-violet-600 hover:shadow-lg focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-gray-800"
          >
            {isLogin ? <ClipLoader size={20} color="#fff" /> : "Daftar"}
          </button>
        </form>

        <div class="mt-8">
          <p
            class="mt-8 text-center text-sm text-gray-600 dark:text-gray-300"
            onClick={() => navigate("/login")}
          >
            <span
              href="#"
              class="font-medium text-green-600 hover:underline dark:text-violet-400"
            >
              Login Disini
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
