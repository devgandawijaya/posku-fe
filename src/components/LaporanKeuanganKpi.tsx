import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  kpi: {
    pendapatan: number; pengeluaran: number; labaKotor: number; labaBersih: number; margin: number;
  };
}

const LaporanKeuanganKpi: React.FC<Props> = ({ kpi }) => (
  <div className="lk-kpi">
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-arrow-trend-up"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+8.2%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.pendapatan, { compact: true })}</h3>
        <p className="summary-title">Total Pendapatan</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-arrow-trend-down"></i></div>
        <span className="summary-percentage negative"><i className="fas fa-arrow-down"></i>-3.1%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.pengeluaran, { compact: true })}</h3>
        <p className="summary-title">Total Pengeluaran</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-inventory">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-coins"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+5.4%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.labaKotor, { compact: true })}</h3>
        <p className="summary-title">Laba Kotor</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-sack-dollar"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+4.8%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.labaBersih, { compact: true })}</h3>
        <p className="summary-title">Laba Bersih</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-percent"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+1.1pt</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.margin.toFixed(1)}%</h3>
        <p className="summary-title">Profit Margin</p>
      </div>
    </div>
  </div>
);

export default LaporanKeuanganKpi;
