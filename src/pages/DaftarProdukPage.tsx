import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Daftar Produk Page
 */
const DaftarProdukPage: React.FC = () => {
  const products = [
    { id: 1, name: 'Kopi Luwak', category: 'Kopi', price: 45000, stock: 50, status: 'Aktif' },
    { id: 2, name: 'Kopi Robusta', category: 'Kopi', price: 35000, stock: 100, status: 'Aktif' },
    { id: 3, name: 'Kopi Arabika', category: 'Kopi', price: 40000, stock: 75, status: 'Aktif' },
    { id: 4, name: 'Teh Hijau', category: 'Teh', price: 25000, stock: 80, status: 'Aktif' },
    { id: 5, name: 'Kopi Susu', category: 'Minuman', price: 30000, stock: 0, status: 'Nonaktif' },
  ];

  const summary = [
    { title: 'Total Produk', value: '5', icon: 'fa-box', iconBg: 'bg-blue' },
    { title: 'Produk Aktif', value: '4', icon: 'fa-check-circle', iconBg: 'bg-green' },
    { title: 'Produk Habis', value: '1', icon: 'fa-exclamation-circle', iconBg: 'bg-red' },
  ];

  return (
    <PageLayout 
      title="Daftar Produk" 
      subtitle="Kelola semua produk dalam inventori"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Produk
        </button>
      }
    >
      <section className="summary-cards">
        {summary.map((item, idx) => (
          <SummaryCard key={idx} title={item.title} value={item.value} percentage={0} icon={item.icon} iconBg={item.iconBg} />
        ))}
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Semua Produk</h2>
          <input type="text" placeholder="Cari produk..." className="input-search" />
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Produk</th>
                <th>Kategori</th>
                <th className="text-right">Harga</th>
                <th className="text-right">Stok</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium">{p.name}</td>
                  <td>{p.category}</td>
                  <td className="text-right">Rp {p.price.toLocaleString('id-ID')}</td>
                  <td className={`text-right ${p.stock === 0 ? 'text-red-500' : ''}`}>{p.stock}</td>
                  <td className="text-center">
                    <span className={`badge ${p.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {p.status}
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

export default DaftarProdukPage;
