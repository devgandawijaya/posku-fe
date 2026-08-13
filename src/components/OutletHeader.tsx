import React from 'react';
import type { Role } from '../lib/useOutlet';

interface Props {
  status: 'all' | 'aktif' | 'nonaktif';
  onStatus: (v: 'all' | 'aktif' | 'nonaktif') => void;
  trxFilter: 'all' | 'with' | 'without';
  onTrx: (v: 'all' | 'with' | 'without') => void;
  q: string;
  onQ: (s: string) => void;
  onAdd: () => void;
  onExport: () => void;
  role: Role;
  canCreate: boolean;
  canExport: boolean;
}

const OutletHeader: React.FC<Props> = (p) => (
  <div className="ot-header" role="region" aria-label="Aksi outlet">
    <div className="field">
      <span className="lbl">Status</span>
      <select value={p.status} onChange={(e) => p.onStatus(e.target.value as Props['status'])} aria-label="Filter Status">
        <option value="all">Semua</option>
        <option value="aktif">Aktif</option>
        <option value="nonaktif">Nonaktif</option>
      </select>
    </div>

    <div className="field">
      <span className="lbl">Transaksi</span>
      <select value={p.trxFilter} onChange={(e) => p.onTrx(e.target.value as Props['trxFilter'])} aria-label="Filter Transaksi">
        <option value="all">Semua Outlet</option>
        <option value="with">Dengan Transaksi</option>
        <option value="without">Tanpa Transaksi</option>
      </select>
    </div>

    <div className="search-wrap">
      <i className="fas fa-search"></i>
      <input
        type="text"
        value={p.q}
        onChange={(e) => p.onQ(e.target.value)}
        placeholder="Cari nama / kode / manager / alamat…"
        aria-label="Cari outlet"
      />
      {p.q && (
        <button type="button" className="clear" onClick={() => p.onQ('')} aria-label="Bersihkan">
          <i className="fas fa-xmark"></i>
        </button>
      )}
    </div>

    <div className="actions">
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={p.onExport}
        disabled={!p.canExport}
        title={p.canExport ? 'Export CSV' : 'Tidak diizinkan'}
        aria-disabled={!p.canExport}
      >
        <i className="fas fa-file-export"></i> Export
      </button>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={p.onAdd}
        disabled={!p.canCreate}
        title={p.canCreate ? 'Tambah outlet baru' : 'Hanya owner yang diizinkan'}
        aria-disabled={!p.canCreate}
      >
        <i className="fas fa-plus"></i> Tambah Outlet
      </button>
    </div>
  </div>
);

export default OutletHeader;
