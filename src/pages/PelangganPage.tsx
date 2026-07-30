import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Pelanggan Page
 */
const PelangganPage: React.FC = () => {
  const customers = [
    { id: 1, name: 'Ahmad Rizal', email: 'ahmad@example.com', phone: '081234567890', transactions: 25, spent: 2500000 },
    { id: 2, name: 'Siti Nurhaliza', email: 'siti@example.com', phone: '081234567891', transactions: 18, spent: 1800000 },
    { id: 3, name: 'Budi Santoso', email: 'budi@example.com', phone: '081234567892', transactions: 12, spent: 1200000 },
    { id: 4, name: 'Dewi Lestari', email: 'dewi@example.com', phone: '081234567893', transactions: 8, spent: 800000 },
  ];

  return (
    <PageLayout 
      title="Pelanggan" 
      subtitle="Kelola data pelanggan"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Pelanggan
        </button>
      }
    >
      <section className="summary-cards">
        <SummaryCard title="Total Pelanggan" value="4" percentage={0} icon="fa-users" iconBg="bg-blue" />
        <SummaryCard title="Pelangan Aktif" value="4" percentage={0} icon="fa-user-check" iconBg="bg-green" />
        <SummaryCard title="Total Transaksi" value="63" percentage={0} icon="fa-shopping-bag" iconBg="bg-purple" />
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Pelanggan</h2>
          <input type="text" placeholder="Cari pelanggan..." className="input-search" />
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th className="text-right">Transaksi</th>
                <th className="text-right">Total Belanja</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="font-medium">{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td className="text-right">{c.transactions}</td>
                  <td className="text-right font-medium">Rp {c.spent.toLocaleString('id-ID')}</td>
                  <td className="text-center">
                    <button className="btn-icon text-blue-600"><i className="fas fa-eye"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageLayout>
  );
};

export default PelangganPage;
