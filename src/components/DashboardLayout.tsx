import React from 'react';
import './DashboardLayout.css';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SummaryCard } from './SummaryCard';

/**
 * DashboardLayout Component
 * - Fully responsive layout
 * - Multiple charts: sales, transactions per store, etc.
 */

// Summary cards data
const summaryData = [
  { title: 'Total Revenue', value: 'Rp 125.000.000', percentage: 12.5, icon: 'fa-wallet', iconBg: 'bg-blue' },
  { title: 'Total Orders', value: '1,234', percentage: 8.2, icon: 'fa-shopping-bag', iconBg: 'bg-green' },
  { title: 'Total Products', value: '456', percentage: -2.4, icon: 'fa-box', iconBg: 'bg-orange' },
  { title: 'Total Customers', value: '789', percentage: 15.7, icon: 'fa-users', iconBg: 'bg-purple' },
];

// Sales chart data (weekly)
const salesData = [65, 45, 80, 55, 90, 70, 85];
const salesLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

// Transactions per store data
const storeData = [
  { store: 'Toko Pusat', transactions: 450, color: '#3B82F6' },
  { store: 'Cabang Utara', transactions: 320, color: '#10B981' },
  { store: 'Cabang Selatan', transactions: 280, color: '#F59E0B' },
  { store: 'Cabang Barat', transactions: 184, color: '#8B5CF6' },
];

// Top products data
const topProducts = [
  { name: 'Kopi Luwak', sold: 234, revenue: 'Rp 23.400.000' },
  { name: 'Kopi Robusta', sold: 189, revenue: 'Rp 18.900.000' },
  { name: 'Kopi Arabika', sold: 156, revenue: 'Rp 15.600.000' },
  { name: 'Teh Hijau', sold: 123, revenue: 'Rp 6.150.000' },
  { name: 'Kopi Susu', sold: 98, revenue: 'Rp 4.900.000' },
];

// Recent activity data
const recentActivity = [
  { id: 1, user: 'Ahmad Rizal', action: 'Menambahkan produk', time: '2 menit yang lalu' },
  { id: 2, user: 'Siti Nurhaliza', action: 'Melakukan transaksi', time: '15 menit yang lalu' },
  { id: 3, user: 'Budi Santoso', action: 'Update stok produk', time: '1 jam yang lalu' },
  { id: 4, user: 'Dewi Lestari', action: 'Refund pesanan #1234', time: '2 jam yang lalu' },
  { id: 5, user: 'Joko Pramono', action: 'Login sistem', time: '3 jam yang lalu' },
];

export const DashboardLayout: React.FC = () => {
  const maxTransactions = Math.max(...storeData.map(s => s.transactions));

  return (
    <div className="dashboard-layout">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Page Header */}
          <header className="page-header">
            <div className="page-header-content">
              <h1 className="page-title">Overview</h1>
              <p className="page-subtitle">Ringkasan aktivitas dan performa bisnis</p>
            </div>
            <div className="page-header-actions">
              <button className="btn btn-secondary">
                <i className="fas fa-download"></i> Export
              </button>
            </div>
          </header>

          {/* Summary Cards */}
          <section className="summary-cards">
            {summaryData.map((item, index) => (
              <SummaryCard
                key={index}
                title={item.title}
                value={item.value}
                percentage={item.percentage}
                icon={item.icon}
                iconBg={item.iconBg}
              />
            ))}
          </section>

          {/* Charts Grid */}
          <div className="charts-grid">
            {/* Sales Chart */}
            <section className="chart-section">
              <div className="section-header">
                <h2 className="section-title">Grafik Penjualan</h2>
                <select className="chart-filter">
                  <option>Minggu Ini</option>
                  <option>Bulan Ini</option>
                  <option>Tahun Ini</option>
                </select>
              </div>
              <div className="chart-placeholder">
                <div className="chart-bars">
                  {salesData.map((height, index) => (
                    <div key={index} className="chart-bar" style={{ height: `${height}%` }}>
                      <span className="bar-tooltip">{height}%</span>
                    </div>
                  ))}
                </div>
                <div className="chart-labels">
                  {salesLabels.map((label, index) => (
                    <span key={index}>{label}</span>
                  ))}
                </div>
              </div>
            </section>

            {/* Transactions by Store */}
            <section className="chart-section">
              <div className="section-header">
                <h2 className="section-title">Transaksi per Toko</h2>
                <select className="chart-filter">
                  <option>Bulan Ini</option>
                  <option>Minggu Ini</option>
                  <option>Tahun Ini</option>
                </select>
              </div>
              <div className="store-chart">
                {storeData.map((store, index) => (
                  <div key={index} className="store-bar-container">
                    <div className="store-bar-label">{store.store}</div>
                    <div className="store-bar-wrapper">
                      <div 
                        className="store-bar" 
                        style={{ 
                          width: `${(store.transactions / maxTransactions) * 100}%`,
                          backgroundColor: store.color 
                        }}
                      >
                        <span className="store-bar-value">{store.transactions}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Second Row: Top Products & Activity */}
          <div className="charts-grid">
            {/* Top Products */}
            <section className="chart-section">
              <div className="section-header">
                <h2 className="section-title">Produk Terlaris</h2>
                <button className="btn-link">Lihat Semua</button>
              </div>
              <div className="top-products">
                {topProducts.map((product, index) => (
                  <div key={index} className="product-item">
                    <div className="product-rank">{index + 1}</div>
                    <div className="product-info">
                      <span className="product-name">{product.name}</span>
                      <span className="product-sold">{product.sold} terjual</span>
                    </div>
                    <div className="product-revenue">{product.revenue}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Activity */}
            <section className="activity-section">
              <div className="section-header">
                <h2 className="section-title">Aktivitas Terbaru</h2>
                <button className="btn-link">Lihat Semua</button>
              </div>
              <div className="activity-table">
                <table>
                  <thead>
                    <tr>
                      <th>Pengguna</th>
                      <th>Aksi</th>
                      <th>Waktu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.map((activity) => (
                      <tr key={activity.id}>
                        <td>
                          <div className="user-cell">
                            <div className="user-avatar">
                              {activity.user.charAt(0)}
                            </div>
                            <span>{activity.user}</span>
                          </div>
                        </td>
                        <td>{activity.action}</td>
                        <td className="time-cell">{activity.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DashboardLayout;
