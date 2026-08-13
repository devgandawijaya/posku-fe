import React from 'react';
import type { LaporanFilters as F } from '../lib/useLaporan';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
}

const PAYMENT_OPTS = [
  { v: 'all',     l: 'Semua Pembayaran' },
  { v: 'cash',    l: 'Tunai' },
  { v: 'qris',    l: 'QRIS' },
  { v: 'ewallet', l: 'E-Wallet' },
  { v: 'debit',   l: 'Debit' },
  { v: 'credit',  l: 'Kredit' },
];
const STATUS_OPTS = [
  { v: 'all',     l: 'Semua Status' },
  { v: 'lunas',   l: 'Lunas' },
  { v: 'pending', l: 'Pending' },
  { v: 'refund',  l: 'Refund' },
];

const LaporanFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="lp-filters" role="region" aria-label="Filter tabel">
    <div className="lp-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (ID / Invoice / Kasir / Toko)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="lp-filter-group">
      <label className="filter-label">Metode Bayar</label>
      <select className="filter-select" value={filters.payment} onChange={(e) => onChange('payment', e.target.value)}>
        {PAYMENT_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="lp-filter-group">
      <label className="filter-label">Status</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="lp-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
    </div>
  </div>
);

export default LaporanFilters;
