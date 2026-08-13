import React from 'react';
import type { TransactionFilters as F } from '../lib/transaction.types';
import { mockStores, mockShifts, mockCashiers } from '../lib/mockTransactions';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
}

const PAYMENT_OPTS = [
  { v: 'all',     l: 'Semua Bayar' },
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
  { v: 'void',    l: 'Void' },
];

export const TransactionFiltersBar: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="tx-filter-bar" role="region" aria-label="Filter transaksi">
    <div className="tx-filter-group">
      <label className="filter-label">Dari</label>
      <input type="date" className="filter-select" value={filters.dateFrom} onChange={(e) => onChange('dateFrom', e.target.value)} />
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Sampai</label>
      <input type="date" className="filter-select" value={filters.dateTo} onChange={(e) => onChange('dateTo', e.target.value)} />
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Toko</label>
      <select className="filter-select" value={filters.storeId} onChange={(e) => onChange('storeId', e.target.value)}>
        <option value="all">Semua Toko</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Shift</label>
      <select className="filter-select" value={filters.shift} onChange={(e) => onChange('shift', e.target.value)}>
        <option value="all">Semua Shift</option>
        {mockShifts.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Kasir</label>
      <select className="filter-select" value={filters.cashier} onChange={(e) => onChange('cashier', e.target.value)}>
        <option value="all">Semua Kasir</option>
        {mockCashiers.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Metode Bayar</label>
      <select className="filter-select" value={filters.payment} onChange={(e) => onChange('payment', e.target.value)}>
        {PAYMENT_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="tx-filter-group">
      <label className="filter-label">Status</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="tx-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (ID / Invoice / Customer)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="tx-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
      <button type="button" className="btn btn-secondary btn-sm">
        <i className="fas fa-file-export"></i> Export
      </button>
    </div>
  </div>
);

export default TransactionFiltersBar;
