import React from 'react';
import type { LaporanStokFilters as F } from '../lib/useLaporanStok';
import { mockCategories } from '../lib/mockProducts';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
}

const LaporanStokFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="ls-filters" role="region" aria-label="Filter tabel">
    <div className="ls-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (Nama Produk / SKU)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="ls-filter-group">
      <label className="filter-label">Kategori</label>
      <select className="filter-select" value={filters.category} onChange={(e) => onChange('category', e.target.value)}>
        {mockCategories.map((c) => <option key={c} value={c === 'Semua' ? 'all' : c}>{c}</option>)}
      </select>
    </div>
    <div className="ls-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
    </div>
  </div>
);

export default LaporanStokFilters;
