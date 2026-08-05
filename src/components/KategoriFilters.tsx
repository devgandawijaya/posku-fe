import React from 'react';
import type { KategoriFilters as F } from '../lib/kategori.types';
import { mockStores } from '../lib/mockKategori';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
}

const STATUS_OPTS = [
  { v: 'all',      l: 'Semua Status' },
  { v: 'active',   l: 'Aktif' },
  { v: 'inactive', l: 'Nonaktif' },
];

export const KategoriFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="kt-filters" role="region" aria-label="Filter kategori">
    <div className="kt-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (Nama / Kode)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="kt-filter-group">
      <label className="filter-label">Status</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="kt-filter-group">
      <label className="filter-label">Scope Cabang</label>
      <select className="filter-select" value={filters.storeId} onChange={(e) => onChange('storeId', e.target.value)}>
        <option value="all">Semua Cabang</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    <div className="kt-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
    </div>
  </div>
);

export default KategoriFilters;
