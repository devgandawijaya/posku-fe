import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Laporan Keuangan Page
 */
const LaporanKeuanganPage: React.FC = () => {
  const summary = [
    { title: 'Total Pendapatan', value: 'Rp 130jt', icon: 'fa-arrow-up', iconBg: 'bg-green' },
    { title: 'Total Pengeluaran', value: 'Rp 110jt', icon: 'fa-arrow-down', iconBg: 'bg-red' },
    { title: 'Laba Bersih', value: 'Rp 20jt', icon: 'fa-wallet', iconBg: 'bg-blue' },
    { title: 'Margin', value: '15.4%', icon: 'fa-percent', iconBg: 'bg-purple' },
  ];

  const financialData = [
    { category: 'Pendapatan Penjualan', amount: 125000000, type: 'income' },
    { category: 'Pendapatan Lainnya', amount: 5000000, type: 'income' },
    { category: 'HPP', amount: 75000000, type: 'expense' },
    { category: 'Beban Operasional', amount: 25000000, type: 'expense' },
    { category: 'Beban Pemasaran', amount: 10000000, type: 'expense' },
  ];

  return (
    <PageLayout 
      title="Laporan Keuangan" 
      subtitle="Analisa keuangan bisnis"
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
          <h2 className="section-title">Laporan Laba Rugi</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kategori</th>
                <th className="text-right">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {financialData.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.category}</td>
                  <td className={`text-right font-medium ${item.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {item.type === 'income' ? '+' : '-'} Rp {item.amount.toLocaleString('id-ID')}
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

export default LaporanKeuanganPage;
