import React from 'react';
import type { Shift } from '../lib/dashboard.types';
import { formatIDR, formatTime, classNames } from '../lib/format';

interface Props {
  shifts: Shift[];
  totals: { cashFloat: number };
}

const STATUS_LABEL: Record<Shift['status'], string> = {
  open:    'Shift Aktif',
  closing: 'Closing',
  closed:  'Selesai',
  overdue: 'Terlambat Closing',
};

const STATUS_TONE: Record<Shift['status'], string> = {
  open:    '',         // default
  closing: 'closing',
  closed:  'closed',
  overdue: 'overdue',
};

export const ShiftPanel: React.FC<Props> = ({ shifts, totals }) => {
  const active = shifts.find((s) => s.status !== 'closed') ?? shifts[0];
  if (!active) {
    return (
      <div className="shift-panel">
        <div className="shift-hero">
          <div className="shift-hero-title">Tidak ada shift aktif</div>
          <div className="shift-hero-store">Mulai shift baru untuk menerima transaksi.</div>
          <div className="shift-actions">
            <button className="btn btn-on-dark"><i className="fas fa-play"></i> Buka Shift</button>
          </div>
        </div>
        <div className="shift-list">
          <div className="text-muted" style={{ padding: 12, fontSize: 12 }}>Belum ada shift hari ini.</div>
        </div>
      </div>
    );
  }

  const diff = active.actual != null ? active.actual - active.expected : 0;
  const varianceTone = diff === 0 ? '' : diff > 0 ? 'in' : 'out';

  return (
    <div className="shift-panel">
      <div className="shift-hero">
        <div className="shift-hero-header">
          <div>
            <div className="shift-hero-title">Shift Aktif — {active.id}</div>
            <div className="shift-hero-store">{active.store}</div>
            <div className="shift-hero-cashier"><i className="fas fa-user"></i> {active.cashier} · dibuka {formatTime(active.openedAt)}</div>
          </div>
          <span className={classNames('shift-hero-status', STATUS_TONE[active.status])}>
            <span className="dot"></span>
            {STATUS_LABEL[active.status]}
          </span>
        </div>

        <div className="shift-hero-amount">{formatIDR(active.expected)}</div>
        <div style={{ fontSize: 11, opacity: 0.85, position: 'relative', zIndex: 1 }}>Estimasi uang di laci saat ini</div>

        <div className="shift-hero-grid">
          <div className="shift-hero-cell">
            <div className="lbl">Modal Awal</div>
            <div className="val">{formatIDR(active.openingCash)}</div>
          </div>
          <div className="shift-hero-cell">
            <div className="lbl">Cash In</div>
            <div className="val">{formatIDR(active.cashIn, { compact: true })}</div>
          </div>
          <div className="shift-hero-cell">
            <div className="lbl">Cash Out</div>
            <div className="val">{formatIDR(active.cashOut, { compact: true })}</div>
          </div>
        </div>

        <div className="cash-summary">
          <div className="cash-cell in">
            <div className="lbl">Total Cash In (Semua Shift)</div>
            <div className="val">{formatIDR(totals.cashFloat, { compact: true })}</div>
          </div>
          <div className={classNames('cash-cell', varianceTone)}>
            <div className="lbl">Selisih Closing</div>
            <div className="val">{active.actual == null ? '—' : formatIDR(diff)}</div>
          </div>
        </div>

        <div className="shift-actions">
          <button className="btn btn-on-dark btn-sm"><i className="fas fa-cash-register"></i> Tambah Transaksi</button>
          <button className="btn btn-on-ghost btn-sm"><i className="fas fa-money-bill-wave"></i> Cash In / Out</button>
          <button className="btn btn-on-ghost btn-sm"><i className="fas fa-flag-checkered"></i> Closing Shift</button>
        </div>
      </div>

      <div className="shift-list" role="list" aria-label="Daftar shift">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <h3 className="section-title">Shift Hari Ini</h3>
          <span className="badge badge-info">{shifts.length} shift</span>
        </div>
        {shifts.map((s) => (
          <div className="shift-row" key={s.id} role="listitem">
            <div>
              <div className="who">{s.cashier}</div>
              <div className="where">{s.store} · {s.id}</div>
            </div>
            <div>
              <div className="amount">{formatIDR(s.expected, { compact: true })}</div>
              <div className="meta">
                {s.status === 'closed'
                  ? `Selesai ${formatTime(s.closedAt!)}`
                  : `Buka ${formatTime(s.openedAt)}`}
                {' · '}
                <span className={classNames('badge', s.status === 'closed' ? 'badge-success' : s.status === 'overdue' ? 'badge-danger' : 'badge-warning')}>
                  {STATUS_LABEL[s.status]}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShiftPanel;
