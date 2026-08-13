import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  kpi: { total: number; active: number; out: number; value: number };
}

export const ProductListKpi: React.FC<Props> = ({ kpi }) => (
  <div className="dp-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-boxes"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+3 SKU</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.total}</h3>
        <p className="summary-title">Total Produk</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-check-circle"></i></div>
        <span className="summary-percentage positive">{Math.round((kpi.active / Math.max(1, kpi.total)) * 100)}%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.active}</h3>
        <p className="summary-title">Produk Aktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-circle-exclamation"></i></div>
        <span className={`summary-percentage ${kpi.out > 0 ? 'negative' : 'positive'}`}>
          <i className={`fas ${kpi.out > 0 ? 'fa-arrow-down' : 'fa-check'}`}></i>
          {kpi.out > 0 ? `${kpi.out}` : 'aman'}
        </span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.out}</h3>
        <p className="summary-title">Stok Habis</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-coins"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+2.1%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.value, { compact: true })}</h3>
        <p className="summary-title">Nilai Inventori</p>
      </div>
    </div>
  </div>
);

export default ProductListKpi;
