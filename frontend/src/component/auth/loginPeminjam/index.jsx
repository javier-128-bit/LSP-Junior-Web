import { useState } from "react";
import useStoreAuth from "../../../store/useStoreAuth";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const LoginPeminjam = ({ setPilihan }) => {
  const navigate = useNavigate();
  const loginPeminjam = useStoreAuth((state) => state.loginPeminjam);
  const isLogin = useStoreAuth((state) => state.isLogin);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginPeminjam(formData);
    if (!res.success) {
      alert("Invalid Credential");
    }
  };
  return (
    <div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 dark:from-gray-900 dark:to-gray-800">
      <div class="w-full max-w-md overflow-hidden rounded-2xl bg-white p-8 shadow-xl dark:bg-gray-800">
        <div class="mb-8 text-center">
          <h2 class="mt-4 text-3xl font-bold text-gray-800 dark:text-white">
            Selamat Datang Peminjam
          </h2>
          <p class="mt-2 text-gray-600 dark:text-gray-300">
            Silahkan Login Ke Akun Anda
          </p>
        </div>

        <form class="space-y-6" onSubmit={handleSubmit}>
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
                class="block w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pr-4 pl-6 text-gray-900 focus:border-violet-500 focus:ring-violet-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-violet-500 dark:focus:ring-violet-500"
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
                class="block w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pr-4 pl-6 text-gray-900 focus:border-violet-500 focus:ring-violet-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-violet-500 dark:focus:ring-violet-500"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            class="w-full transform rounded-lg bg-green-700 px-4 py-3 font-medium text-white shadow-md transition duration-300 hover:from-violet-700 hover:to-violet-600 hover:shadow-lg focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-gray-800"
          >
            {isLogin ? <ClipLoader size={20} color="#fff" /> : "Login"}
          </button>
        </form>

        <div class="mt-8">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300 dark:border-gray-600"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="bg-white px-2 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                Pilih Login
              </span>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3">
            <p
              href="#"
              class="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-green-700 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 text-white cursor-pointer"
            >
              <span class="ml-2 text-white">Peminjam</span>
            </p>

            <p
              class="inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 cursor-pointer"
              onClick={() => setPilihan(1)}
            >
              <span class="ml-2">Admin</span>
            </p>
          </div>

          <p
            class="mt-8 text-center text-sm text-gray-600 dark:text-gray-300"
            onClick={() => navigate("/register")}
          >
            <span class="font-medium text-green-700 hover:underline dark:text-violet-400">
              Daftar Disini
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPeminjam;
