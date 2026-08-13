import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  kpi: { totalProducts: number; normal: number; low: number; out: number; assetValue: number };
}

const ManageStokKpi: React.FC<Props> = ({ kpi }) => (
  <div className="ms-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-boxes"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+3 SKU</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.totalProducts}</h3>
        <p className="summary-title">Total Produk</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-check-circle"></i></div>
        <span className="summary-percentage positive">{Math.round((kpi.normal / Math.max(1, kpi.totalProducts)) * 100)}%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.normal}</h3>
        <p className="summary-title">Stok Normal</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-inventory">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-triangle-exclamation"></i></div>
        <span className={`summary-percentage ${kpi.low > 0 ? 'negative' : 'positive'}`}>
          <i className={`fas ${kpi.low > 0 ? 'fa-arrow-down' : 'fa-check'}`}></i>{kpi.low}
        </span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.low}</h3>
        <p className="summary-title">Hampir Habis</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-circle-exclamation"></i></div>
        <span className={`summary-percentage ${kpi.out > 0 ? 'negative' : 'positive'}`}>
          <i className={`fas ${kpi.out > 0 ? 'fa-arrow-down' : 'fa-check'}`}></i>{kpi.out}
        </span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{kpi.out}</h3>
        <p className="summary-title">Habis</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-vault"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+1.4%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.assetValue, { compact: true })}</h3>
        <p className="summary-title">Total Nilai Aset</p>
      </div>
    </div>
  </div>
);

export default ManageStokKpi;
