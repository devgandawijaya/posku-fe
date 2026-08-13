import React from 'react';
import type { RaRole } from '../lib/useRoleAccess';

interface Props {
  tab: 'role' | 'user' | 'audit';
  onTab: (t: Props['tab']) => void;
  role: RaRole;
  onCloneRole: () => void;
  onAddRole: () => void;
  onExport: () => void;
  canCreate: boolean;
  canExport: boolean;
  totalRole: number;
  totalUser: number;
  totalAudit: number;
}

const TABS: Array<{ key: Props['tab']; label: string; icon: string }> = [
  { key: 'role',  label: 'Role',  icon: 'fa-user-shield' },
  { key: 'user',  label: 'User',  icon: 'fa-users' },
  { key: 'audit', label: 'Audit Log', icon: 'fa-clipboard-list' },
];

const RAHeader: React.FC<Props> = (p) => (
  <div className="ra-header" role="region" aria-label="Aksi role akses">
    <div className="ra-tabs" role="tablist">
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          className={`ra-tab ${p.tab === t.key ? 'on' : ''}`}
          onClick={() => p.onTab(t.key)}
          role="tab"
          aria-selected={p.tab === t.key}
        >
          <i className={`fas ${t.icon}`}></i>
          <span>{t.label}</span>
          <span className="count">
            {t.key === 'role' ? p.totalRole : t.key === 'user' ? p.totalUser : p.totalAudit}
          </span>
        </button>
      ))}
    </div>

    <div className="actions">
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={p.onCloneRole}
        disabled={!p.canCreate || p.tab !== 'role'}
        title={p.canCreate ? 'Duplicate role yang sedang dipilih' : 'Tidak diizinkan'}
      >
        <i className="fas fa-copy"></i> Clone Role
      </button>
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={p.onExport}
        disabled={!p.canExport}
        title={p.canExport ? 'Export' : 'Tidak diizinkan'}
      >
        <i className="fas fa-file-export"></i> Export
      </button>
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={p.onAddRole}
        disabled={!p.canCreate || p.tab !== 'role'}
        title={p.canCreate ? 'Tambah role' : 'Hanya owner yang diizinkan'}
      >
        <i className="fas fa-plus"></i> Tambah Role
      </button>
    </div>
  </div>
);

export default RAHeader;
