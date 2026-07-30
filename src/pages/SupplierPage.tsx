import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Supplier Page
 */
const SupplierPage: React.FC = () => {
  const suppliers = [
    { id: 1, name: 'PT Kopi Nusantara', contact: 'Budi', phone: '021-1234567', products: 5, status: 'Aktif' },
    { id: 2, name: 'CV Teh Sejahtera', contact: 'Siti', phone: '021-2345678', products: 3, status: 'Aktif' },
    { id: 3, name: 'UD Minuman Fresh', contact: 'Joko', phone: '021-3456789', products: 4, status: 'Nonaktif' },
  ];

  return (
    <PageLayout 
      title="Supplier" 
      subtitle="Kelola data supplier"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Supplier
        </button>
      }
    >
      <section className="summary-cards">
        <SummaryCard title="Total Supplier" value="3" percentage={0} icon="fa-truck" iconBg="bg-blue" />
        <SummaryCard title="Supplier Aktif" value="2" percentage={0} icon="fa-check-circle" iconBg="bg-green" />
        <SummaryCard title="Supplier Nonaktif" value="1" percentage={0} icon="fa-times-circle" iconBg="bg-red" />
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Supplier</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Supplier</th>
                <th>Contact</th>
                <th>Telepon</th>
                <th className="text-right">Produk</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((s) => (
                <tr key={s.id}>
                  <td className="font-medium">{s.name}</td>
                  <td>{s.contact}</td>
                  <td>{s.phone}</td>
                  <td className="text-right">{s.products}</td>
                  <td className="text-center">
                    <span className={`badge ${s.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn-icon text-blue-600 mr-2"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon text-red-600"><i className="fas fa-trash"></i></button>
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

export default SupplierPage;
