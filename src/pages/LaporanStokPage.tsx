import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Laporan Stok Page
 */
const LaporanStokPage: React.FC = () => {
  const summary = [
    { title: 'Stok Masuk', value: '305', icon: 'fa-arrow-down', iconBg: 'bg-green' },
    { title: 'Stok Keluar', value: '220', icon: 'fa-arrow-up', iconBg: 'bg-red' },
    { title: 'Sisa Stok', value: '85', icon: 'fa-boxes', iconBg: 'bg-blue' },
    { title: 'Nilai Stok', value: 'Rp 3.1jt', icon: 'fa-money-bill', iconBg: 'bg-purple' },
  ];

  const stockData = [
    { product: 'Kopi Luwak', masuk: 50, keluar: 30, sisa: 20, value: 900000 },
    { product: 'Kopi Robusta', masuk: 100, keluar: 80, sisa: 20, value: 700000 },
    { product: 'Kopi Arabika', masuk: 75, keluar: 50, sisa: 25, value: 1000000 },
    { product: 'Teh Hijau', masuk: 80, keluar: 60, sisa: 20, value: 500000 },
  ];

  return (
    <PageLayout 
      title="Laporan Stok" 
      subtitle="Analisa pergerakan stok"
      actions={
        <button className="btn btn-secondary">
          <i className="fas fa-download"></i> Export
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
          <h2 className="section-title">Riwayat Stok</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th className="text-right">Masuk</th>
                <th className="text-right">Keluar</th>
                <th className="text-right">Sisa</th>
                <th className="text-right">Nilai</th>
              </tr>
            </thead>
            <tbody>
              {stockData.map((item, idx) => (
                <tr key={idx}>
                  <td className="font-medium">{item.product}</td>
                  <td className="text-right text-green-600">+{item.masuk}</td>
                  <td className="text-right text-red-600">-{item.keluar}</td>
                  <td className="text-right">{item.sisa}</td>
                  <td className="text-right font-medium">Rp {item.value.toLocaleString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageLayout>
  );
};

export default LaporanStokPage;
