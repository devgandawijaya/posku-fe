import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Manage Stok Page
 */
const ManageStokPage: React.FC = () => {
  const stockItems = [
    { id: 1, name: 'Kopi Luwak', current: 50, min: 10, max: 100, status: 'Normal' },
    { id: 2, name: 'Kopi Robusta', current: 100, min: 20, max: 150, status: 'Normal' },
    { id: 3, name: 'Kopi Arabika', current: 5, min: 15, max: 100, status: 'Hampir Habis' },
    { id: 4, name: 'Teh Hijau', current: 80, min: 10, max: 100, status: 'Normal' },
    { id: 5, name: 'Kopi Susu', current: 0, min: 10, max: 80, status: 'Habis' },
  ];

  const summary = [
    { title: 'Total Produk', value: '5', icon: 'fa-box', iconBg: 'bg-blue' },
    { title: 'Stok Normal', value: '3', icon: 'fa-check-circle', iconBg: 'bg-green' },
    { title: 'Hampir Habis', value: '1', icon: 'fa-exclamation-triangle', iconBg: 'bg-yellow' },
    { title: 'Habis', value: '1', icon: 'fa-times-circle', iconBg: 'bg-red' },
  ];

  return (
    <PageLayout 
      title="Manage Stok" 
      subtitle="Kelola inventori dan stok produk"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Stok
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
          <h2 className="section-title">Kelola Stok</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th className="text-right">Stok Saat Ini</th>
                <th className="text-right">Min</th>
                <th className="text-right">Max</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {stockItems.map((item) => (
                <tr key={item.id}>
                  <td className="font-medium">{item.name}</td>
                  <td className="text-right">{item.current}</td>
                  <td className="text-right text-slate-400">{item.min}</td>
                  <td className="text-right text-slate-400">{item.max}</td>
                  <td className="text-center">
                    <span className={`badge ${
                      item.status === 'Normal' ? 'badge-success' : 
                      item.status === 'Hampir Habis' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-secondary">Restok</button>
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

export default ManageStokPage;
