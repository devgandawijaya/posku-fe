import React from 'react';
import { formatNumber } from '../lib/format';

interface Kpi {
  totalRole: number;
  roleAktif: number;
  roleNon: number;
  totalUser: number;
  userTanpaRole: number;
}

const RAKpi: React.FC<{ kpi: Kpi }> = ({ kpi }) => (
  <div className="ra-kpi">
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-user-shield"></i></div>
        <span className="summary-percentage positive">Total</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.totalRole)}</h3>
        <p className="summary-title">Total Role</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-check-circle"></i></div>
        <span className="summary-percentage positive">Aktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.roleAktif)}</h3>
        <p className="summary-title">Role Aktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-danger">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-pause"></i></div>
        <span className="summary-percentage negative">Nonaktif</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.roleNon)}</h3>
        <p className="summary-title">Role Nonaktif</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-blue"><i className="fas fa-users"></i></div>
        <span className="summary-percentage positive">Total</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.totalUser)}</h3>
        <p className="summary-title">Total User</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-warning">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-user-slash"></i></div>
        <span className="summary-percentage negative">Orphan</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.userTanpaRole)}</h3>
        <p className="summary-title">User tanpa Role</p>
      </div>
    </div>
  </div>
);

export default RAKpi;
