// src/routes/index.tsx
import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Lazy load halaman
const LoginPage = lazy(() => import('../pages/LoginPage'));
const DashboardPage = lazy(() => import('../pages/DashboardPage'));

// Operasional
const KasirBaruPage = lazy(() => import('../pages/KasirBaruPage'));
const RiwayatTransaksiPage = lazy(() => import('../pages/RiwayatTransaksiPage'));
const ReturRefundPage = lazy(() => import('../pages/ReturRefundPage'));

// Stok & Produk
const TambahProdukPage = lazy(() => import('../pages/TambahProdukPage'));
const DaftarProdukPage = lazy(() => import('../pages/DaftarProdukPage'));
const KategoriPage = lazy(() => import('../pages/KategoriPage'));
const ManageStokPage = lazy(() => import('../pages/ManageStokPage'));

// Pelanggan & Supplier
const PelangganPage = lazy(() => import('../pages/PelangganPage'));
const SupplierPage = lazy(() => import('../pages/SupplierPage'));

// Pengaturan Umum
const OutletPage = lazy(() => import('../pages/OutletPage'));
const RoleAksesPage = lazy(() => import('../pages/RoleAksesPage'));
const IntegrasiPage = lazy(() => import('../pages/IntegrasiPage'));

// Analisis
const LaporanPenjualanPage = lazy(() => import('../pages/LaporanPenjualanPage'));
const LaporanStokPage = lazy(() => import('../pages/LaporanStokPage'));
const LaporanKeuanganPage = lazy(() => import('../pages/LaporanKeuanganPage'));

// Import storage service
import { storageService } from '../services/storage.service';

// Protected Route
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = storageService.getToken();
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

// Loading fallback
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600 mx-auto"></div>
      <p className="mt-4 text-xl font-medium text-gray-600">Memuat aplikasi...</p>
    </div>
  </div>
);

// Root Routes
const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Halaman login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Operasional */}
        <Route
          path="/kasir-baru"
          element={
            <ProtectedRoute>
              <KasirBaruPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/riwayat-transaksi"
          element={
            <ProtectedRoute>
              <RiwayatTransaksiPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/retur-refund"
          element={
            <ProtectedRoute>
              <ReturRefundPage />
            </ProtectedRoute>
          }
        />

        {/* Stok & Produk */}
        <Route
          path="/tambah-produk"
          element={
            <ProtectedRoute>
              <TambahProdukPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/daftar-produk"
          element={
            <ProtectedRoute>
              <DaftarProdukPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/kategori"
          element={
            <ProtectedRoute>
              <KategoriPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-stok"
          element={
            <ProtectedRoute>
              <ManageStokPage />
            </ProtectedRoute>
          }
        />

        {/* Pelanggan & Supplier */}
        <Route
          path="/pelanggan"
          element={
            <ProtectedRoute>
              <PelangganPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/supplier"
          element={
            <ProtectedRoute>
              <SupplierPage />
            </ProtectedRoute>
          }
        />

        {/* Pengaturan Umum */}
        <Route
          path="/outlet"
          element={
            <ProtectedRoute>
              <OutletPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/role-akses"
          element={
            <ProtectedRoute>
              <RoleAksesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/integrasi"
          element={
            <ProtectedRoute>
              <IntegrasiPage />
            </ProtectedRoute>
          }
        />

        {/* Analisis */}
        <Route
          path="/laporan-penjualan"
          element={
            <ProtectedRoute>
              <LaporanPenjualanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laporan-stok"
          element={
            <ProtectedRoute>
              <LaporanStokPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laporan-keuangan"
          element={
            <ProtectedRoute>
              <LaporanKeuanganPage />
            </ProtectedRoute>
          }
        />

        {/* Redirect semua route lain ke login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
