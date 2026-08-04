import React, { useMemo, useState } from 'react';
import type { AlertItem, AlertKind, Severity } from '../lib/dashboard.types';
import { classNames } from '../lib/format';

interface Props { alerts: AlertItem[]; }

const KIND_ICON: Record<AlertKind, string> = {
  shift:  'fa-cash-register',
  stock:  'fa-boxes',
  device: 'fa-tablet-screen-button',
  sync:   'fa-arrows-rotate',
};

const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'Kritis', warning: 'Peringatan', info: 'Info',
};

type FilterKey = 'all' | AlertKind;

export const AlertsCenter: React.FC<Props> = ({ alerts }) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const counts = useMemo(() => ({
    all:      alerts.length,
    shift:    alerts.filter((a) => a.kind === 'shift').length,
    stock:    alerts.filter((a) => a.kind === 'stock').length,
    device:   alerts.filter((a) => a.kind === 'device').length,
    sync:     alerts.filter((a) => a.kind === 'sync').length,
    critical: alerts.filter((a) => a.severity === 'critical').length,
  }), [alerts]);

  const list = useMemo(
    () => alerts.filter((a) => filter === 'all' || a.kind === filter),
    [alerts, filter],
  );

  return (
    <div className="alerts-card" role="region" aria-label="Alert operasional">
      <div className="section-header" style={{ marginBottom: 0 }}>
        <h3 className="section-title">
          <i className="fas fa-triangle-exclamation text-warning" style={{ marginRight: 6 }}></i>
          Alert Operasional
        </h3>
        <span className="badge badge-danger">{counts.critical} kritis</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {([
          ['all',    'Semua',   counts.all],
          ['shift',  'Shift',   counts.shift],
          ['stock',  'Stok',    counts.stock],
          ['device', 'Device',  counts.device],
          ['sync',   'Sync',    counts.sync],
        ] as Array<[FilterKey, string, number]>).map(([k, label, n]) => (
          <button
            key={k}
            type="button"
            className={classNames('btn', 'btn-sm', filter === k ? 'btn-primary' : 'btn-secondary')}
            onClick={() => setFilter(k)}
          >
            {label} <span style={{ opacity: 0.7, marginLeft: 4 }}>({n})</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div style={{ padding: 16, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
          <i className="fas fa-circle-check" style={{ color: 'var(--success)', marginRight: 6 }}></i>
          Tidak ada alert untuk filter ini.
        </div>
      ) : list.map((a) => (
        <div className={classNames('alert-row', a.severity)} key={a.id} role="alert">
          <div className="alert-icon"><i className={`fas ${KIND_ICON[a.kind]}`}></i></div>
          <div className="alert-body">
            <div className="alert-title">{a.title}</div>
            <div className="alert-detail">{a.detail} · {a.store}</div>
            <div className="alert-meta">
              <span className={`badge ${a.severity === 'critical' ? 'badge-danger' : a.severity === 'warning' ? 'badge-warning' : 'badge-info'}`}>
                {SEVERITY_LABEL[a.severity]}
              </span>
              {' · '}{a.age}
            </div>
          </div>
          <button className="btn-icon" aria-label="Tutup alert"><i className="fas fa-xmark"></i></button>
        </div>
      ))}
    </div>
  );
};

export default AlertsCenter;
