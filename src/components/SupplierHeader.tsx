import React from 'react';
import type { StoreOption } from '../lib/store.types';
import type { Role } from '../lib/useSupplier';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  status: 'all' | 'aktif' | 'nonaktif';
  onStatus: (v: 'all' | 'aktif' | 'nonaktif') => void;
  q: string;
  onQ: (s: string) => void;
  onAdd: () => void;
  onExport: () => void;
  stores: StoreOption[];
  role: Role;
  canCreate: boolean;
  scopedStoreName?: string;
}

const SupplierHeader: React.FC<Props> = (p) => (
  <div className="sp-header" role="region" aria-label="Aksi supplier">
    <div className="field">
      <span className="lbl">Filter Toko</span>
      <select
        value={p.storeId}
        onChange={(e) => p.onStore(e.target.value)}
        disabled={p.role === 'staff'}
        aria-label="Filter Toko"
      >
        <option value="all">Semua Toko</option>
        {p.stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>

    <div className="field">
      <span className="lbl">Status</span>
      <select
        value={p.status}
        onChange={(e) => p.onStatus(e.target.value as Props['status'])}
        aria-label="Filter Status"
      >
        <option value="all">Semua</option>
        <option value="aktif">Aktif</option>
        <option value="nonaktif">Nonaktif</option>
      </select>
    </div>

    <div className="search-wrap">
      <i className="fas fa-search"></i>
      <input
        type="text"
        value={p.q}
        onChange={(e) => p.onQ(e.target.value)}
        placeholder="Cari nama / kode / kontak / kategori…"
        aria-label="Cari supplier"
      />
      {p.q && (
        <button type="button" className="clear" onClick={() => p.onQ('')} aria-label="Bersihkan">
          <i className="fas fa-xmark"></i>
        </button>
      )}
    </div>

    {p.role === 'staff' && p.scopedStoreName && (
      <span className="sp-scope-tag" title="Scope toko otomatis dari role">
        <i className="fas fa-store"></i> {p.scopedStoreName}
      </span>
    )}

    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={p.onExport}>
        <i className="fas fa-file-export"></i> Export
      </button>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={p.onAdd}
        disabled={!p.canCreate}
        title={p.canCreate ? 'Tambah supplier baru' : 'Role Anda tidak diizinkan'}
        aria-disabled={!p.canCreate}
      >
        <i className="fas fa-plus"></i> Tambah Supplier
      </button>
    </div>
  </div>
);

export default SupplierHeader;
