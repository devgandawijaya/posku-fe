import React from 'react';
import { mockStores } from '../lib/mockProducts';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  onAdd: () => void;
  onImport: () => void;
  onExport: () => void;
  onTransfer: () => void;
}

export const ProductListHeader: React.FC<Props> = ({ storeId, onStore, onAdd, onImport, onExport, onTransfer }) => (
  <div className="dp-header" role="region" aria-label="Aksi daftar produk">
    <div className="store-picker">
      <i className="fas fa-store"></i>
      <select value={storeId} onChange={(e) => onStore(e.target.value)} aria-label="Pilih Toko">
        <option value="all">Semua Toko</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>

    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={onTransfer}>
        <i className="fas fa-right-left"></i> Transfer Stok
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onImport}>
        <i className="fas fa-file-import"></i> Import
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onExport}>
        <i className="fas fa-file-export"></i> Export
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={onAdd}>
        <i className="fas fa-plus"></i> Tambah Produk
      </button>
    </div>
  </div>
);

export default ProductListHeader;
