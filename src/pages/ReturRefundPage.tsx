import React from 'react';
import { PageLayout } from '../components/PageLayout';

/**
 * Retur & Refund Page
 */
const ReturRefundPage: React.FC = () => {
  const returns = [
    { id: 'RET001', date: '28 Jul 2026', customer: 'Ahmad Rizal', product: 'Kopi Luwak', amount: 45000, status: 'Disetujui' },
    { id: 'RET002', date: '27 Jul 2026', customer: 'Siti Nurhaliza', product: 'Teh Hijau', amount: 25000, status: 'Pending' },
    { id: 'RET003', date: '26 Jul 2026', customer: 'Budi Santoso', product: 'Kopi Robusta', amount: 35000, status: 'Ditolak' },
  ];

  return (
    <PageLayout 
      title="Retur & Refund" 
      subtitle="Kelola pengembalian barang dan refund"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Ajukan Retur
        </button>
      }
    >
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Retur & Refund</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tanggal</th>
                <th>Customer</th>
                <th>Produk</th>
                <th className="text-right">Nominal</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((ret) => (
                <tr key={ret.id}>
                  <td className="font-medium">{ret.id}</td>
                  <td>{ret.date}</td>
                  <td>{ret.customer}</td>
                  <td>{ret.product}</td>
                  <td className="text-right font-medium">Rp {ret.amount.toLocaleString('id-ID')}</td>
                  <td className="text-center">
                    <span className={`badge ${
                      ret.status === 'Disetujui' ? 'badge-success' : 
                      ret.status === 'Pending' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {ret.status}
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

export default ReturRefundPage;
