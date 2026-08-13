import React from 'react';
import type { ManageStokFilters as F, StockStatus } from '../lib/useManageStok';
import { mockCategories } from '../lib/mockProducts';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
}

const STATUS_OPTS = [
  { v: 'all',    l: 'Semua Status' },
  { v: 'normal', l: 'Normal (≥10)' },
  { v: 'low',    l: 'Hampir Habis (<10)' },
  { v: 'out',    l: 'Habis' },
];

const ManageStokFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="ms-filters" role="region" aria-label="Filter stok">
    <div className="ms-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (Nama / SKU / Barcode)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="ms-filter-group">
      <label className="filter-label">Status Stok</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value as StockStatus)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="ms-filter-group">
      <label className="filter-label">Kategori</label>
      <select className="filter-select" value={filters.category} onChange={(e) => onChange('category', e.target.value)}>
        {mockCategories.map((c) => <option key={c} value={c === 'Semua' ? 'all' : c}>{c}</option>)}
      </select>
    </div>
    <div className="ms-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
    </div>
  </div>
);

export default ManageStokFilters;
