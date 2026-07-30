import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Laporan Penjualan Page
 */
const LaporanPenjualanPage: React.FC = () => {
  const summary = [
    { title: 'Hari Ini', value: 'Rp 2.500.000', icon: 'fa-calendar-day', iconBg: 'bg-blue' },
    { title: 'Minggu Ini', value: 'Rp 15.000.000', icon: 'fa-calendar-week', iconBg: 'bg-green' },
    { title: 'Bulan Ini', value: 'Rp 65.000.000', icon: 'fa-calendar-alt', iconBg: 'bg-purple' },
    { title: 'Pertumbuhan', value: '+15.3%', icon: 'fa-chart-line', iconBg: 'bg-green' },
  ];

  const salesData = [65, 45, 80, 55, 90, 70, 85];
  const salesLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <PageLayout 
      title="Laporan Penjualan" 
      subtitle="Analisa performa penjualan"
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
          <h2 className="section-title">Grafik Penjualan</h2>
          <select className="input-search">
            <option>7 Hari Terakhir</option>
            <option>30 Hari Terakhir</option>
            <option>Bulan Ini</option>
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
    </PageLayout>
  );
};

export default LaporanPenjualanPage;
