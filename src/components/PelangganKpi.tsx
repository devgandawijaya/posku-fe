import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

interface Props {
  kpi: { total: number; newThisMonth: number; totalTrx: number; avgCLV: number };
}

const PelangganKpi: React.FC<Props> = ({ kpi }) => (
  <div className="pl-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-users"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+{kpi.newThisMonth}</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.total)}</h3>
        <p className="summary-title">Total Pelanggan</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-user-plus"></i></div>
        <span className="summary-percentage positive">Bulan Ini</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.newThisMonth)}</h3>
        <p className="summary-title">Pelanggan Baru</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-inventory">
      <div className="summary-card-header">
        <div className="summary-icon bg-blue"><i className="fas fa-shopping-bag"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+6.2%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.totalTrx)}</h3>
        <p className="summary-title">Total Transaksi</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-vault"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+3.4%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.avgCLV, { compact: true })}</h3>
        <p className="summary-title">Average Lifetime Value</p>
      </div>
    </div>
  </div>
);

export default PelangganKpi;
