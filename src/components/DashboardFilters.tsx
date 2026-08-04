import React from 'react';
import type { DashboardFilters as Filters } from '../lib/dashboard.types';
import { mockTenants, mockShifts } from '../lib/mockDashboard';

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
}

const payments = [
  { value: 'all',     label: 'Semua Pembayaran' },
  { value: 'cash',    label: 'Tunai' },
  { value: 'qris',    label: 'QRIS' },
  { value: 'ewallet', label: 'E-Wallet' },
  { value: 'debit',   label: 'Kartu Debit' },
  { value: 'credit',  label: 'Kartu Kredit' },
];
const cashiers = Array.from(new Set(mockShifts.map((s) => s.cashier)));

export const DashboardFilters: React.FC<Props> = ({ filters, onChange, onReset }) => {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => onChange({ ...filters, [k]: v });

  return (
    <div className="filter-bar" role="region" aria-label="Filter dashboard">
      <div className="filter-group">
        <label className="filter-label" htmlFor="f-tenant">Tenant</label>
        <select id="f-tenant" className="filter-select" value={filters.tenantId} onChange={(e) => set('tenantId', e.target.value)}>
          <option value="all">Semua Tenant</option>
          {Array.from(new Set(mockTenants.map((t) => t.tenant))).map((t) => (
            <option key={t} value={t.toLowerCase().replace(/\s+/g, '-')}>{t}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="f-store">Toko</label>
        <select id="f-store" className="filter-select" value={filters.storeId} onChange={(e) => set('storeId', e.target.value)}>
          <option value="all">Semua Toko</option>
          {mockTenants.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="f-cashier">Kasir</label>
        <select id="f-cashier" className="filter-select" value={filters.cashier} onChange={(e) => set('cashier', e.target.value)}>
          <option value="all">Semua Kasir</option>
          {cashiers.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="f-shift">Shift</label>
        <select id="f-shift" className="filter-select" value={filters.shift} onChange={(e) => set('shift', e.target.value)}>
          <option value="all">Semua Shift</option>
          {mockShifts.map((s) => <option key={s.id} value={s.id}>{s.id} — {s.cashier}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="f-pay">Metode Bayar</label>
        <select id="f-pay" className="filter-select" value={filters.payment} onChange={(e) => set('payment', e.target.value)}>
          {payments.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="f-range">Periode</label>
        <select id="f-range" className="filter-select" value={filters.range} onChange={(e) => set('range', e.target.value as Filters['range'])}>
          <option value="today">Hari Ini</option>
          <option value="7d">7 Hari</option>
          <option value="30d">30 Hari</option>
          <option value="mtd">Bulan Ini</option>
          <option value="custom">Kustom…</option>
        </select>
      </div>

      <div className="filter-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          <i className="fas fa-rotate-left"></i> Reset
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => {/* apply is reactive */}}>
          <i className="fas fa-filter"></i> Terapkan
        </button>
      </div>
    </div>
  );
};

export default DashboardFilters;
