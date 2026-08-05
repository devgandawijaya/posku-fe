import React from 'react';
import type { ProductFilters as F } from '../lib/product.types';
import { mockCategories } from '../lib/mockProducts';

interface Props {
  filters: F;
  onChange: <K extends keyof F>(k: K, v: F[K]) => void;
  onReset: () => void;
  onCreate: () => void;
}

const STATUS_OPTS = [
  { v: 'all', l: 'Semua Status' },
  { v: 'active', l: 'Aktif' },
  { v: 'inactive', l: 'Nonaktif' },
];

export const ProductFiltersBar: React.FC<Props> = ({ filters, onChange, onReset, onCreate }) => (
  <div className="pd-filters" role="region" aria-label="Filter produk">
    <div className="pd-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (Nama / SKU / Barcode)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="pd-filter-group">
      <label className="filter-label">Kategori</label>
      <select className="filter-select" value={filters.category} onChange={(e) => onChange('category', e.target.value)}>
        {mockCategories.map((c) => <option key={c} value={c === 'Semua' ? 'all' : c}>{c}</option>)}
      </select>
    </div>
    <div className="pd-filter-group">
      <label className="filter-label">Status</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="pd-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onCreate}>
        <i className="fas fa-plus"></i> Tambah
      </button>
    </div>
  </div>
);

export default ProductFiltersBar;
