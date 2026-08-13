import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

interface Kpi {
  total: number;
  aktif: number;
  nonaktif: number;
  totalPurchases: number;
}

const SupplierKpi: React.FC<{ kpi: Kpi }> = ({ kpi }) => (
  <div className="sp-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-blue"><i className="fas fa-truck"></i></div>
        <span className="summary-percentage positive">Semua</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.total)}</h3>
        <p className="summary-title">Total Supplier</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-check-circle"></i></div>
        <span className="summary-percentage positive">Aktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.aktif)}</h3>
        <p className="summary-title">Supplier Aktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-danger">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-times-circle"></i></div>
        <span className="summary-percentage negative">Nonaktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.nonaktif)}</h3>
        <p className="summary-title">Supplier Nonaktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-money-bill-wave"></i></div>
        <span className="summary-percentage positive">Total</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.totalPurchases, { compact: true })}</h3>
        <p className="summary-title">Nilai Pembelian</p>
      </div>
    </div>
  </div>
);

export default SupplierKpi;
