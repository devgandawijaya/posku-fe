import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Kategori Page
 */
const KategoriPage: React.FC = () => {
  const categories = [
    { id: 1, name: 'Kopi', products: 15, status: 'Aktif' },
    { id: 2, name: 'Teh', products: 8, status: 'Aktif' },
    { id: 3, name: 'Minuman', products: 12, status: 'Aktif' },
    { id: 4, name: 'Makanan', products: 6, status: 'Nonaktif' },
  ];

  return (
    <PageLayout 
      title="Kategori Produk" 
      subtitle="Kelola kategori produk"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Kategori
        </button>
      }
    >
      <section className="summary-cards">
        <SummaryCard title="Total Kategori" value="4" percentage={0} icon="fa-tags" iconBg="bg-blue" />
        <SummaryCard title="Kategori Aktif" value="3" percentage={0} icon="fa-check-circle" iconBg="bg-green" />
        <SummaryCard title="Kategori Nonaktif" value="1" percentage={0} icon="fa-times-circle" iconBg="bg-red" />
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Kategori</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Kategori</th>
                <th className="text-right">Jumlah Produk</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="font-medium">{cat.name}</td>
                  <td className="text-right">{cat.products}</td>
                  <td className="text-center">
                    <span className={`badge ${cat.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {cat.status}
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

export default KategoriPage;
