import React from 'react';
import { PageLayout } from '../components/PageLayout';

/**
 * Riwayat Transaksi Page
 */
const RiwayatTransaksiPage: React.FC = () => {
  const transactions = [
    { id: 'TRX001', date: '30 Jul 2026', customer: 'Ahmad Rizal', total: 125000, status: 'Lunas' },
    { id: 'TRX002', date: '30 Jul 2026', customer: 'Siti Nurhaliza', total: 85000, status: 'Lunas' },
    { id: 'TRX003', date: '29 Jul 2026', customer: 'Budi Santoso', total: 250000, status: 'Lunas' },
    { id: 'TRX004', date: '29 Jul 2026', customer: 'Dewi Lestari', total: 45000, status: 'Pending' },
    { id: 'TRX005', date: '28 Jul 2026', customer: 'Joko Pramono', total: 175000, status: 'Lunas' },
  ];

  return (
    <PageLayout 
      title="Riwayat Transaksi" 
      subtitle="Lihat semua riwayat transaksi"
      actions={
        <button className="btn btn-secondary">
          <i className="fas fa-download"></i> Export
        </button>
      }
    >
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Transaksi</h2>
          <input 
            type="text" 
            placeholder="Cari transaksi..." 
            className="input-search"
          />
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Transaksi</th>
                <th>Tanggal</th>
                <th>Customer</th>
                <th className="text-right">Total</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trx) => (
                <tr key={trx.id}>
                  <td className="font-medium">{trx.id}</td>
                  <td>{trx.date}</td>
                  <td>{trx.customer}</td>
                  <td className="text-right font-medium">Rp {trx.total.toLocaleString('id-ID')}</td>
                  <td className="text-center">
                    <span className={`badge ${trx.status === 'Lunas' ? 'badge-success' : 'badge-warning'}`}>
                      {trx.status}
                    </span>
                  </td>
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

export default RiwayatTransaksiPage;
