import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import useStoreAuth from "../store/useStoreAuth";
import HalamanPeminjaman from "../page/home/peminjaman";
import DaftarBukuAdmin from "../page/admin/manajemenbuku";
import LoginPage from "../page/auth/login";
import RegisterPage from "../page/auth/register";
import HalamanLanding from "../page/home/landing";
import HalamanKeranjang from "../page/home/keranjang";
import HalamanHistory from "../page/home/history";
import HalamanPengembalian from "../page/admin/manajemenpeminjaman";
import HalamanManajemenBuku from "../page/admin/manajemenpeminjaman";
import { useEffect } from "react";
import HalamanManajemenPengembalian from "../page/admin/manajemen";

const Routerr = () => {
  const checkAuthAdmin = useStoreAuth((state) => state.checkAuthAdmin);
  const checkAuthPeminjam = useStoreAuth((state) => state.checkAuthPeminjam);
  const authPeminjam = useStoreAuth((state) => state.authPeminjam);
  const authAdmin = useStoreAuth((state) => state.authAdmin);

  useEffect(() => {
    checkAuthAdmin();
    checkAuthPeminjam();
  }, []);

  // Komponen untuk protect route admin
  const AdminRoute = ({ children }) => {
    // Jika belum login sama sekali
    if (!authAdmin && !authPeminjam) {
      return <Navigate to="/login" replace />;
    }
    // Jika login sebagai peminjam, redirect ke home peminjam
    if (authPeminjam && !authAdmin) {
      return <Navigate to="/home" replace />;
    }
    // Jika login sebagai admin, boleh akses
    if (authAdmin) {
      return children;
    }
    return <Navigate to="/login" replace />;
  };

  // Komponen untuk protect route peminjam
  const PeminjamRoute = ({ children }) => {
    // Jika belum login sama sekali
    if (!authAdmin && !authPeminjam) {
      return <Navigate to="/login" replace />;
    }
    // Jika login sebagai admin, redirect ke dashboard admin
    if (authAdmin && !authPeminjam) {
      return <Navigate to="/admin/buku" replace />;
    }
    // Jika login sebagai peminjam, boleh akses
    if (authPeminjam) {
      return children;
    }
    return <Navigate to="/login" replace />;
  };

  // Komponen untuk public route (login/register)
  const PublicRoute = ({ children }) => {
    // Jika sudah login sebagai admin, redirect ke dashboard
    if (authAdmin) {
      return <Navigate to="/admin/buku" replace />;
    }
    // Jika sudah login sebagai peminjam, redirect ke home
    if (authPeminjam) {
      return <Navigate to="/home" replace />;
    }
    // Jika belum login, boleh akses halaman public
    return children;
  };

  return (
    <Router>
      <Routes>
        {/* Route Admin - hanya bisa diakses oleh admin */}
        <Route
          path="/admin/buku"
          element={
            <AdminRoute>
              <DaftarBukuAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/pengembalian"
          element={
            <AdminRoute>
              <HalamanManajemenPengembalian />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/manajemen"
          element={
            <AdminRoute>
              <HalamanManajemenBuku />
            </AdminRoute>
          }
        />

        {/* Route Auth - hanya bisa diakses jika belum login */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />

        <Route
          path="/"
          element={
            <PublicRoute>
              <HalamanLanding />
            </PublicRoute>
          }
        />

        {/* Route Peminjam - hanya bisa diakses oleh peminjam */}
        <Route
          path="/home"
          element={
            <PeminjamRoute>
              <HalamanPeminjaman />
            </PeminjamRoute>
          }
        />

        <Route
          path="/keranjang"
          element={
            <PeminjamRoute>
              <HalamanKeranjang />
            </PeminjamRoute>
          }
        />

        <Route
          path="/history"
          element={
            <PeminjamRoute>
              <HalamanHistory />
            </PeminjamRoute>
          }
        />

        {/* Catch all route - redirect ke halaman yang sesuai */}
        <Route
          path="*"
          element={
            authAdmin ? (
              <Navigate to="/admin/buku" replace />
            ) : authPeminjam ? (
              <Navigate to="/home" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default Routerr;
