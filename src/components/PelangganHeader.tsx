import React from 'react';
import type { StoreOption } from '../lib/store.types';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  q: string;
  onQ: (s: string) => void;
  onAdd: () => void;
  onExport: () => void;
  onBroadcast: () => void;
  stores: StoreOption[];
}

const PelangganHeader: React.FC<Props> = (p) => (
  <div className="pl-header" role="region" aria-label="Aksi pelanggan">
    <div className="field">
      <span className="lbl">Filter Cabang</span>
      <select value={p.storeId} onChange={(e) => p.onStore(e.target.value)} aria-label="Filter Cabang">
        <option value="all">All Stores</option>
        {p.stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>

    <div className="search-wrap">
      <i className="fas fa-search"></i>
      <input
        type="text"
        value={p.q}
        onChange={(e) => p.onQ(e.target.value)}
        placeholder="Cari Nama / No. HP / Email / Kode Member…"
        aria-label="Cari pelanggan"
      />
      {p.q && (
        <button type="button" className="clear" onClick={() => p.onQ('')} aria-label="Bersihkan">
          <i className="fas fa-xmark"></i>
        </button>
      )}
    </div>

    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={p.onBroadcast}>
        <i className="fas fa-bullhorn"></i> Broadcast
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={p.onExport}>
        <i className="fas fa-file-export"></i> Export
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={p.onAdd}>
        <i className="fas fa-plus"></i> Tambah Pelanggan
      </button>
    </div>
  </div>
);

export default PelangganHeader;
