import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  kpi: { total: number; orders: number; aov: number; net: number; avgPerStore: number; byStoreMap: Map<string, { revenue: number; orders: number }> };
}

const LaporanKpi: React.FC<Props> = ({ kpi }) => {
  const storeCount = kpi.byStoreMap.size || 1;
  return (
    <div className="lp-kpi">
      <div className="summary-card kpi-card tone-profit">
        <div className="summary-card-header">
          <div className="summary-icon bg-emerald"><i className="fas fa-coins"></i></div>
          <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+8.4%</span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(kpi.total, { compact: true })}</h3>
          <p className="summary-title">Total Omzet</p>
        </div>
      </div>
      <div className="summary-card kpi-card">
        <div className="summary-card-header">
          <div className="summary-icon bg-blue"><i className="fas fa-receipt"></i></div>
          <span className="summary-percentage positive">{kpi.orders} trx</span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{kpi.orders}</h3>
          <p className="summary-title">Total Transaksi</p>
        </div>
      </div>
      <div className="summary-card kpi-card tone-saas">
        <div className="summary-card-header">
          <div className="summary-icon bg-green"><i className="fas fa-sack-dollar"></i></div>
          <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+5.1%</span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(kpi.net, { compact: true })}</h3>
          <p className="summary-title">Laba Bersih</p>
        </div>
      </div>
      <div className="summary-card kpi-card">
        <div className="summary-card-header">
          <div className="summary-icon bg-indigo"><i className="fas fa-bag-shopping"></i></div>
          <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+2.7%</span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(kpi.aov, { compact: true })}</h3>
          <p className="summary-title">Average Order Value</p>
        </div>
      </div>
      <div className="summary-card kpi-card tone-inventory">
        <div className="summary-card-header">
          <div className="summary-icon bg-teal"><i className="fas fa-store"></i></div>
          <span className="badge badge-info">{storeCount} toko</span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(kpi.avgPerStore, { compact: true })}</h3>
          <p className="summary-title">Rata-rata Penjualan per Cabang</p>
        </div>
      </div>
    </div>
  );
};

export default LaporanKpi;
