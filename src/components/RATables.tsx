import React from 'react';
import type { Role, User, AuditEntry } from '../lib/role-access.types';
import { formatDate, formatTime, formatNumber } from '../lib/format';

// ========== Role Table ==========
interface RoleProps {
  rows: Role[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  onEdit: (r: Role) => void;
  onDelete: (r: Role) => void;
  onClone: (r: Role) => void;
  onToggle: (r: Role) => void;
  onPerm: (r: Role) => void;
  canEdit: boolean;
  canDelete: boolean;
  canCreate: boolean;
}

const countGranted = (r: Role): number => {
  let n = 0;
  for (const m of Object.keys(r.permissions)) for (const a of Object.keys(r.permissions[m] ?? {})) {
    if ((r.permissions[m] as Record<string, boolean>)[a]) n++;
  }
  return n;
};

export const RoleTable: React.FC<RoleProps> = (p) => (
  <>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Role</th>
            <th>Scope</th>
            <th>Outlet</th>
            <th className="text-center">Permission</th>
            <th className="text-right">User</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada role sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((r) => {
            const granted = countGranted(r);
            return (
              <tr key={r.id}>
                <td>
                  <div className="ra-role-cell">
                    <span className={`ra-role-avatar ${r.scope}`}><i className="fas fa-user-shield"></i></span>
                    <div>
                      <div className="name">
                        {r.name}
                        {r.isSystem && <span className="ra-chip sys" title="System role"><i className="fas fa-lock"></i>System</span>}
                      </div>
                      <div className="desc">{r.description ?? '—'}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`ra-chip ${r.scope}`}>
                    <i className={`fas ${r.scope === 'company' ? 'fa-building' : 'fa-store'}`}></i>
                    {r.scope === 'company' ? 'Company' : 'Outlet'}
                  </span>
                </td>
                <td>
                  {r.scope === 'company' ? (
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>Semua outlet</span>
                  ) : r.storeIds.length === 0 ? (
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>— belum ada —</span>
                  ) : (
                    <div className="ra-store-mini">
                      {r.storeIds.slice(0, 2).map((id) => (
                        <span className="ra-store-chip" key={id}>{id.toUpperCase()}</span>
                      ))}
                      {r.storeIds.length > 2 && <span className="ra-store-more">+{r.storeIds.length - 2}</span>}
                    </div>
                  )}
                </td>
                <td className="text-center">
                  <button className="ra-perm-btn" onClick={() => p.onPerm(r)}>
                    <i className="fas fa-key"></i>{granted} granted
                  </button>
                </td>
                <td className="text-right"><strong>{formatNumber(r.userCount)}</strong></td>
                <td className="text-center">
                  <span className={`sp-status ${r.status}`}>
                    <i className={`fas ${r.status === 'aktif' ? 'fa-check' : 'fa-pause'}`}></i>{r.status}
                  </span>
                </td>
                <td className="text-center">
                  <div className="ms-actions">
                    <button className="btn-icon" onClick={() => p.onPerm(r)} title="Edit permission" aria-label="Permission"><i className="fas fa-key"></i></button>
                    <button className="btn-icon" onClick={() => p.onClone(r)} disabled={!p.canCreate} title="Duplicate" aria-label="Clone"><i className="fas fa-copy"></i></button>
                    <button className="btn-icon" onClick={() => p.onToggle(r)} disabled={!p.canEdit} title={p.canEdit ? 'Toggle' : 'Tidak diizinkan'} aria-label="Toggle"><i className={`fas ${r.status === 'aktif' ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i></button>
                    <button className="btn-icon" onClick={() => p.onEdit(r)} disabled={!p.canEdit} title="Edit" aria-label="Edit"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon danger" disabled={!p.canDelete || r.isSystem} title={r.isSystem ? 'System role' : 'Hapus'} aria-label="Hapus"
                      onClick={() => { if (!r.isSystem && p.canDelete && confirm(`Hapus role "${r.name}"?`)) p.onDelete(r); }}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    <div className="tx-pager">
      <span>Halaman <strong>{p.page}</strong> dari <strong>{p.totalPages}</strong></span>
      <div className="right">
        <button type="button" className="pg-btn" disabled={p.page <= 1} onClick={() => p.onPage(p.page - 1)} aria-label="Sebelumnya"><i className="fas fa-chevron-left"></i></button>
        <button type="button" className="pg-btn" disabled={p.page >= p.totalPages} onClick={() => p.onPage(p.page + 1)} aria-label="Berikutnya"><i className="fas fa-chevron-right"></i></button>
      </div>
    </div>
  </>
);

// ========== User Table ==========
interface UserProps {
  rows: User[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  roles: Role[];
  onAssignRole: (u: User) => void;
  onAssignStore: (u: User) => void;
  onToggle: (u: User) => void;
  storeName: (id: string) => string;
  canAssign: boolean;
  canToggle: boolean;
}

export const UserTable: React.FC<UserProps> = (p) => (
  <>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Username / Email</th>
            <th>Role</th>
            <th>Outlet</th>
            <th className="text-center">Last Login</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada user sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((u) => {
            const r = p.roles.find((x) => x.id === u.roleId);
            return (
              <tr key={u.id}>
                <td>
                  <div className="ra-role-cell">
                    <span className="ra-user-avatar">{u.name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()}</span>
                    <div>
                      <div className="name">{u.name}</div>
                      <div className="desc">{u.id}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="ra-contact">
                    <div><i className="fas fa-user" style={{ width: 12, marginRight: 4 }}></i>{u.username}</div>
                    <div className="email"><i className="fas fa-envelope" style={{ width: 12, marginRight: 4 }}></i>{u.email}</div>
                  </div>
                </td>
                <td>
                  {r ? (
                    <span className={`ra-chip ${r.scope}`}>
                      <i className={`fas ${r.scope === 'company' ? 'fa-building' : 'fa-store'}`}></i>{r.name}
                    </span>
                  ) : (
                    <span className="ra-chip orphan"><i className="fas fa-circle-exclamation"></i>Tanpa Role</span>
                  )}
                </td>
                <td>
                  {u.storeIds.length === 0 ? (
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>
                  ) : (
                    <div className="ra-store-mini">
                      {u.storeIds.slice(0, 2).map((id) => (
                        <span className="ra-store-chip" key={id}><i className="fas fa-store" style={{ fontSize: 9 }}></i>{p.storeName(id)}</span>
                      ))}
                      {u.storeIds.length > 2 && <span className="ra-store-more">+{u.storeIds.length - 2}</span>}
                    </div>
                  )}
                </td>
                <td className="text-center">
                  {u.lastLoginAt ? (
                    <div className="ra-last-login">
                      <strong>{formatDate(u.lastLoginAt)}</strong>
                      <small>{formatTime(u.lastLoginAt)}</small>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>
                  )}
                </td>
                <td className="text-center">
                  <span className={`sp-status ${u.status}`}>
                    <i className={`fas ${u.status === 'aktif' ? 'fa-check' : 'fa-pause'}`}></i>{u.status}
                  </span>
                </td>
                <td className="text-center">
                  <div className="ms-actions">
                    <button className="btn-icon" onClick={() => p.onAssignRole(u)} disabled={!p.canAssign} title="Assign Role" aria-label="Assign Role">
                      <i className="fas fa-user-tag"></i>
                    </button>
                    <button className="btn-icon" onClick={() => p.onAssignStore(u)} disabled={!p.canAssign} title="Assign Outlet" aria-label="Assign Outlet">
                      <i className="fas fa-store"></i>
                    </button>
                    <button className="btn-icon" onClick={() => p.onToggle(u)} disabled={!p.canToggle} title="Toggle" aria-label="Toggle">
                      <i className={`fas ${u.status === 'aktif' ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    <div className="tx-pager">
      <span>Halaman <strong>{p.page}</strong> dari <strong>{p.totalPages}</strong></span>
      <div className="right">
        <button type="button" className="pg-btn" disabled={p.page <= 1} onClick={() => p.onPage(p.page - 1)} aria-label="Sebelumnya"><i className="fas fa-chevron-left"></i></button>
        <button type="button" className="pg-btn" disabled={p.page >= p.totalPages} onClick={() => p.onPage(p.page + 1)} aria-label="Berikutnya"><i className="fas fa-chevron-right"></i></button>
      </div>
    </div>
  </>
);

// ========== Audit Table ==========
interface AuditProps {
  rows: AuditEntry[];
  q: string;
  onQ: (s: string) => void;
}

const ACTION_LABEL: Record<AuditEntry['action'], { label: string; tone: string; icon: string }> = {
  role_create:        { label: 'Role Create',        tone: 'green',  icon: 'fa-plus-circle' },
  role_update:        { label: 'Role Update',        tone: 'blue',   icon: 'fa-pen' },
  role_delete:        { label: 'Role Delete',        tone: 'red',    icon: 'fa-trash' },
  role_toggle:        { label: 'Role Toggle',        tone: 'amber',  icon: 'fa-toggle-on' },
  permission_change:  { label: 'Permission',         tone: 'indigo', icon: 'fa-key' },
  user_assign:        { label: 'User Assign',        tone: 'blue',   icon: 'fa-user-tag' },
  user_unassign:      { label: 'User Unassign',      tone: 'amber',  icon: 'fa-user-minus' },
  store_assign:       { label: 'Store Assign',       tone: 'teal',   icon: 'fa-store' },
  store_unassign:     { label: 'Store Unassign',     tone: 'amber',  icon: 'fa-store-slash' },
};

export const AuditTable: React.FC<AuditProps> = (p) => (
  <>
    <div className="search-wrap" style={{ marginBottom: 10, maxWidth: 420 }}>
      <i className="fas fa-search"></i>
      <input
        type="text"
        value={p.q}
        onChange={(e) => p.onQ(e.target.value)}
        placeholder="Cari actor / aksi / detail…"
        aria-label="Cari audit"
      />
      {p.q && <button type="button" className="clear" onClick={() => p.onQ('')} aria-label="Bersihkan"><i className="fas fa-xmark"></i></button>}
    </div>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Waktu</th>
            <th>Aktor</th>
            <th>Aksi</th>
            <th>Detail</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada audit entry.
              </td>
            </tr>
          ) : p.rows.map((a) => {
            const meta = ACTION_LABEL[a.action];
            return (
              <tr key={a.id}>
                <td>
                  <div className="ra-last-login">
                    <strong>{formatDate(a.at)}</strong>
                    <small>{formatTime(a.at)}</small>
                  </div>
                </td>
                <td><span className="ra-actor"><i className="fas fa-user"></i>{a.actorName}</span></td>
                <td><span className={`ra-action ${meta.tone}`}><i className={`fas ${meta.icon}`}></i>{meta.label}</span></td>
                <td><span className="ra-detail">{a.detail}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </>
);
