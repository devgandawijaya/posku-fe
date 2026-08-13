import React from 'react';
import { formatNumber } from '../lib/format';

interface Kpi {
  total: number;
  connected: number;
  error: number;
  pending: number;
  disconnected: number;
}

const IntKpi: React.FC<{ kpi: Kpi }> = ({ kpi }) => (
  <div className="it-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-blue"><i className="fas fa-plug"></i></div>
        <span className="summary-percentage positive">Total</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.total)}</h3>
        <p className="summary-title">Total Integrasi</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-link"></i></div>
        <span className="summary-percentage positive">Aktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.connected)}</h3>
        <p className="summary-title">Connected</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-danger">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-triangle-exclamation"></i></div>
        <span className="summary-percentage negative">Gangguan</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.error)}</h3>
        <p className="summary-title">Error</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-warning">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-hourglass-half"></i></div>
        <span className="summary-percentage">Menunggu</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.pending)}</h3>
        <p className="summary-title">Pending</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-unlink"></i></div>
        <span className="summary-percentage">Idle</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.disconnected)}</h3>
        <p className="summary-title">Disconnected</p>
      </div>
    </div>
  </div>
);

export default IntKpi;
