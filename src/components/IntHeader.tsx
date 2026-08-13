import React from 'react';
import type { IRole } from '../lib/useIntegrasi';
import type { IntegrationStatus } from '../lib/integrasi.types';

interface Props {
  q: string;
  onQ: (s: string) => void;
  status: 'all' | IntegrationStatus;
  onStatus: (v: 'all' | IntegrationStatus) => void;
  scope: 'all' | 'company' | 'store';
  onScope: (v: 'all' | 'company' | 'store') => void;
  onExport: () => void;
  role: IRole;
  canExport: boolean;
  totalAll: number;
  totalShown: number;
}

const IntHeader: React.FC<Props> = (p) => (
  <div className="it-header" role="region" aria-label="Aksi integrasi">
    <div className="field">
      <span className="lbl">Status</span>
      <select value={p.status} onChange={(e) => p.onStatus(e.target.value as Props['status'])} aria-label="Filter Status">
        <option value="all">Semua</option>
        <option value="connected">Connected</option>
        <option value="disconnected">Disconnected</option>
        <option value="error">Error</option>
        <option value="pending">Pending</option>
      </select>
    </div>

    <div className="field">
      <span className="lbl">Scope</span>
      <select value={p.scope} onChange={(e) => p.onScope(e.target.value as Props['scope'])} aria-label="Filter Scope">
        <option value="all">Semua Scope</option>
        <option value="company">Company</option>
        <option value="store">Outlet</option>
      </select>
    </div>

    <div className="search-wrap">
      <i className="fas fa-search"></i>
      <input
        type="text"
        value={p.q}
        onChange={(e) => p.onQ(e.target.value)}
        placeholder="Cari provider / nama / deskripsi…"
        aria-label="Cari integrasi"
      />
      {p.q && (
        <button type="button" className="clear" onClick={() => p.onQ('')} aria-label="Bersihkan">
          <i className="fas fa-xmark"></i>
        </button>
      )}
    </div>

    <div className="actions">
      <span className="it-counter" title="Jumlah integrasi tampil">
        <i className="fas fa-plug"></i> {p.totalShown}/{p.totalAll}
      </span>
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={p.onExport}
        disabled={!p.canExport}
        title={p.canExport ? 'Export konfigurasi' : 'Tidak diizinkan'}
      >
        <i className="fas fa-file-export"></i> Export
      </button>
    </div>
  </div>
);

export default IntHeader;
