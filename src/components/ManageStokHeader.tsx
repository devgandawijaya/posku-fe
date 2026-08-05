import React from 'react';
import { mockStores } from '../lib/mockProducts';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  onRestok: () => void;
  onTransfer: () => void;
  onOpname: () => void;
}

const ManageStokHeader: React.FC<Props> = ({ storeId, onStore, onRestok, onTransfer, onOpname }) => (
  <div className="ms-header" role="region" aria-label="Aksi stok">
    <div className="store-picker">
      <i className="fas fa-warehouse"></i>
      <select value={storeId} onChange={(e) => onStore(e.target.value)} aria-label="Pilih Toko/Gudang">
        <option value="all">Semua Toko / Gudang</option>
        {mockStores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>

    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={onOpname}>
        <i className="fas fa-clipboard-check"></i> Stock Opname
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onTransfer}>
        <i className="fas fa-right-left"></i> Transfer Stok
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={onRestok}>
        <i className="fas fa-truck-ramp-box"></i> Restok
      </button>
    </div>
  </div>
);

export default ManageStokHeader;
