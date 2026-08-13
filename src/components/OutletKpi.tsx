import React from 'react';
import { formatNumber } from '../lib/format';

interface Kpi {
  total: number;
  aktif: number;
  nonaktif: number;
  newOutlets: number;
  activeWithTrx: number;
  activeNoTrx: number;
}

const OutletKpi: React.FC<{ kpi: Kpi }> = ({ kpi }) => (
  <div className="ot-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-blue"><i className="fas fa-store"></i></div>
        <span className="summary-percentage positive">Total</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.total)}</h3>
        <p className="summary-title">Total Outlet</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-check-circle"></i></div>
        <span className="summary-percentage positive">Aktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.aktif)}</h3>
        <p className="summary-title">Outlet Aktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-danger">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-times-circle"></i></div>
        <span className="summary-percentage negative">Nonaktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.nonaktif)}</h3>
        <p className="summary-title">Outlet Nonaktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-sparkles"></i></div>
        <span className="summary-percentage positive">90 hari</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.newOutlets)}</h3>
        <p className="summary-title">Outlet Baru</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-cash-register"></i></div>
        <span className="summary-percentage positive">Operasional</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.activeWithTrx)}</h3>
        <p className="summary-title">Outlet dgn Transaksi</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-warning">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-circle-exclamation"></i></div>
        <span className="summary-percentage negative">Idle</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.activeNoTrx)}</h3>
        <p className="summary-title">Outlet tanpa Transaksi</p>
      </div>
    </div>
  </div>
);

export default OutletKpi;

