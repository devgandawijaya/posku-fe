import React from 'react';
import type { ListFilters } from '../lib/useProductList';
import { mockStores, mockCategories } from '../lib/mockProducts';

interface Props {
  filters: ListFilters;
  onChange: <K extends keyof ListFilters>(k: K, v: ListFilters[K]) => void;
  onReset: () => void;
}

const STOCK_OPTS = [
  { v: 'all',       l: 'Semua Stok' },
  { v: 'available', l: 'Tersedia (≥10)' },
  { v: 'low',       l: 'Menipis (<10)' },
  { v: 'out',       l: 'Habis' },
];
const STATUS_OPTS = [
  { v: 'all',      l: 'Semua Status' },
  { v: 'active',   l: 'Aktif' },
  { v: 'inactive', l: 'Nonaktif' },
];

export const ProductListFilters: React.FC<Props> = ({ filters, onChange, onReset }) => (
  <div className="dp-filters" role="region" aria-label="Filter daftar produk">
    <div className="dp-filter-group" style={{ gridColumn: '1 / -1' }}>
      <label className="filter-label">Cari (Nama / SKU / Barcode)</label>
      <input
        type="text"
        className="filter-select"
        value={filters.q}
        onChange={(e) => onChange('q', e.target.value)}
        placeholder="Ketik untuk mencari..."
      />
    </div>
    <div className="dp-filter-group">
      <label className="filter-label">Kategori</label>
      <select className="filter-select" value={filters.category} onChange={(e) => onChange('category', e.target.value)}>
        {mockCategories.map((c) => <option key={c} value={c === 'Semua' ? 'all' : c}>{c}</option>)}
      </select>
    </div>
    <div className="dp-filter-group">
      <label className="filter-label">Status Stok</label>
      <select className="filter-select" value={filters.stock} onChange={(e) => onChange('stock', e.target.value as ListFilters['stock'])}>
        {STOCK_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="dp-filter-group">
      <label className="filter-label">Status</label>
      <select className="filter-select" value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
        {STATUS_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="dp-filter-group">
      <label className="filter-label">Cabang</label>
      <select className="filter-select" value={filters.storeId} onChange={(e) => onChange('storeId', e.target.value)}>
        <option value="all">Semua Cabang</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    <div className="dp-filter-actions">
      <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
        <i className="fas fa-rotate-left"></i> Reset
      </button>
    </div>
  </div>
);

export default ProductListFilters;
