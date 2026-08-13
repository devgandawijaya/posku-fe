import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  summary: { total: number; topName: string; omzet: number };
}

export const KategoriKpi: React.FC<Props> = ({ summary }) => (
  <div className="kt-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-tags"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+2</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{summary.total}</h3>
        <p className="summary-title">Total Kategori</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-fire"></i></div>
        <span className="badge badge-success">Top</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value" style={{ fontSize: 16 }}>{summary.topName}</h3>
        <p className="summary-title">Kategori Terlaris</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-coins"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+5.4%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(summary.omzet, { compact: true })}</h3>
        <p className="summary-title">Total Omzet per Kategori</p>
      </div>
    </div>
  </div>
);

export default KategoriKpi;
