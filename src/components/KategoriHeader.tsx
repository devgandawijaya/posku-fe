import React from 'react';
import { mockStores } from '../lib/mockKategori';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  onAdd: () => void;
  onExport: () => void;
}

export const KategoriHeader: React.FC<Props> = ({ storeId, onStore, onAdd, onExport }) => (
  <div className="kt-header" role="region" aria-label="Aksi kategori">
    <div className="store-picker">
      <i className="fas fa-store"></i>
      <select value={storeId} onChange={(e) => onStore(e.target.value)} aria-label="Pilih Cabang/Toko">
        <option value="all">All Stores</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>

    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={onExport}>
        <i className="fas fa-file-export"></i> Export
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={onAdd}>
        <i className="fas fa-plus"></i> Tambah Kategori
      </button>
    </div>
  </div>
);

export default KategoriHeader;
