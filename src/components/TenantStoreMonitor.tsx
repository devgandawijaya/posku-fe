import React from 'react';
import type { TenantStore } from '../lib/dashboard.types';
import { formatIDR, classNames } from '../lib/format';

interface Props { stores: TenantStore[]; }

const STATUS_LABEL: Record<TenantStore['status'], string> = {
  online: 'Online', degraded: 'Degraded', offline: 'Offline',
};

export const TenantStoreMonitor: React.FC<Props> = ({ stores }) => {
  const totals = stores.reduce(
    (a, s) => ({
      revenue: a.revenue + s.revenueToday,
      devices: a.devices + s.devices,
      online:  a.online + (s.status === 'online' ? 1 : 0),
      open:    a.open   + s.openShifts,
    }),
    { revenue: 0, devices: 0, online: 0, open: 0 },
  );

  return (
    <div className="monitor-card" role="region" aria-label="Monitoring multi-toko">
      <div className="section-header" style={{ marginBottom: 4 }}>
        <h3 className="section-title">
          <i className="fas fa-store" style={{ marginRight: 6, color: 'var(--primary)' }}></i>
          Monitoring Multi-Tenant &amp; Toko
        </h3>
        <div style={{ display: 'flex', gap: 6 }}>
          <span className="badge badge-success">{totals.online} online</span>
          <span className="badge badge-info">{totals.devices} device</span>
          <span className="badge badge-warning">{totals.open} shift</span>
        </div>
      </div>

      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
        Total revenue hari ini: <strong style={{ color: 'var(--text-primary)' }}>{formatIDR(totals.revenue, { compact: true })}</strong>
      </div>

      <div>
        {stores.map((s) => {
          const healthTone = s.health >= 80 ? '' : s.health >= 50 ? 'warn' : 'crit';
          return (
            <div className="monitor-row" key={s.id}>
              <div>
                <div className="monitor-name">
                  <span className={classNames('status-dot', s.status)}></span>
                  {s.name}
                </div>
                <div className="monitor-sub">{s.tenant} · {s.city} · {s.devices} device · {s.openShifts} shift · {STATUS_LABEL[s.status]}</div>
              </div>
              <div className={`health-bar ${healthTone}`} title={`Health ${s.health}%`}>
                <span style={{ width: `${s.health}%` }}></span>
              </div>
              <div className="monitor-rev">{formatIDR(s.revenueToday, { compact: true })}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TenantStoreMonitor;
