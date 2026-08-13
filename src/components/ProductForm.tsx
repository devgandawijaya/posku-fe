import React, { useState } from 'react';
import type { Product, PStatus, PUnit } from '../lib/product.types';
import { mockStores } from '../lib/mockProducts';

interface Props {
  initial: Product | null;
  onSubmit: (data: Omit<Product, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

const empty: Omit<Product, 'id' | 'createdAt'> = {
  sku: '', barcode: '', name: '', category: 'Kopi',
  price: 0, cost: 0, stock: 0, unit: 'pcs',
  status: 'active', hasImage: false, icon: 'fa-box',
};

const CATEGORIES = ['Kopi', 'Teh', 'Minuman', 'Makanan', 'Snack', 'ATK'];
const UNITS: PUnit[] = ['pcs', 'kg', 'pack', 'box', 'liter'];

export const ProductForm: React.FC<Props> = ({ initial, onSubmit, onCancel }) => {
  const [data, setData] = useState<Omit<Product, 'id' | 'createdAt'>>(() => {
    if (!initial) return empty;
    return {
      sku: initial.sku, barcode: initial.barcode, name: initial.name,
      category: initial.category, price: initial.price, cost: initial.cost,
      stock: initial.stock, unit: initial.unit, status: initial.status,
      hasImage: initial.hasImage, icon: initial.icon,
    };
  });

  const set = <K extends keyof typeof data>(k: K, v: typeof data[K]) => setData((d) => ({ ...d, [k]: v }));

  return (
    <form
      className="pd-form-card"
      onSubmit={(e) => { e.preventDefault(); onSubmit(data); }}
      aria-label="Form produk"
    >
      <div className="section-header" style={{ marginBottom: 12 }}>
        <h3 className="section-title">{initial ? 'Edit Produk' : 'Tambah Produk'}</h3>
        {initial && <span className="badge badge-info">{initial.sku}</span>}
      </div>

      <div className="pd-image-upload">
        <span className="pd-image-preview"><i className={`fas ${data.icon}`}></i></span>
        <div className="pd-image-meta">
          <strong>Gambar Produk</strong>
          JPG/PNG maks 2MB. <span style={{ color: 'var(--primary-dark)' }}>{data.hasImage ? '1 gambar terpasang' : 'Belum ada gambar'}</span>
          <div style={{ marginTop: 4 }}>
            <button type="button" className="btn-link" onClick={() => set('hasImage', !data.hasImage)}>
              {data.hasImage ? 'Lepas gambar' : 'Pakai placeholder'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Nama Produk *</label>
          <input className="form-input" value={data.name} onChange={(e) => set('name', e.target.value)} required placeholder="cth. Kopi Luwak Original 250g" />
        </div>
        <div className="form-group">
          <label className="form-label">SKU *</label>
          <input className="form-input" value={data.sku} onChange={(e) => set('sku', e.target.value)} required placeholder="SKU00001" />
        </div>
        <div className="form-group">
          <label className="form-label">Barcode *</label>
          <input className="form-input" value={data.barcode} onChange={(e) => set('barcode', e.target.value)} required placeholder="89910..." style={{ fontFamily: 'monospace' }} />
        </div>
        <div className="form-group">
          <label className="form-label">Kategori *</label>
          <select className="form-input" value={data.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Satuan *</label>
          <select className="form-input" value={data.unit} onChange={(e) => set('unit', e.target.value as PUnit)}>
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Harga Jual *</label>
          <input type="number" className="form-input" value={data.price} onChange={(e) => set('price', Number(e.target.value))} required min={0} placeholder="0" />
        </div>
        <div className="form-group">
          <label className="form-label">Harga Modal</label>
          <input type="number" className="form-input" value={data.cost} onChange={(e) => set('cost', Number(e.target.value))} min={0} placeholder="0" />
        </div>
        <div className="form-group">
          <label className="form-label">Stok Awal *</label>
          <input type="number" className="form-input" value={data.stock} onChange={(e) => set('stock', Number(e.target.value))} required min={0} placeholder="0" />
        </div>
        <div className="form-group">
          <label className="form-label">Toko Awal</label>
          <select className="form-input" defaultValue={mockStores[0].id}>
            {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-input" value={data.status} onChange={(e) => set('status', e.target.value as PStatus)}>
            <option value="active">Aktif</option>
            <option value="inactive">Nonaktif</option>
          </select>
        </div>
      </div>

      <div className="form-actions" style={{ marginTop: 14 }}>
        <button type="submit" className="btn btn-primary">
          <i className="fas fa-save"></i> Simpan
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Batal</button>
      </div>
    </form>
  );
};

export default ProductForm;
