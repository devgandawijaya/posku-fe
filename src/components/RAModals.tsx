import React, { useEffect, useState } from 'react';
import type { Role } from '../lib/role-access.types';
import type { StoreOption } from '../lib/store.types';
import { MODULES, ACTIONS } from '../lib/mockRoleAccess';

interface RoleFormProps {
  open: boolean;
  initial?: Role | null;
  stores: StoreOption[];
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    description?: string;
    scope: Role['scope'];
    storeIds: string[];
    permissions: Role['permissions'];
  }) => void;
}

const emptyPerms = (): Role['permissions'] => {
  const out: Role['permissions'] = {};
  for (const m of MODULES) {
    out[m.key] = {};
    for (const a of ACTIONS) out[m.key]![a.key] = false;
  }
  return out;
};

export const RoleFormModal: React.FC<RoleFormProps> = ({ open, initial, stores, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [description, setDesc] = useState('');
  const [scope, setScope] = useState<Role['scope']>('store');
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [perms, setPerms] = useState<Role['permissions']>(emptyPerms);

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? '');
      setDesc(initial?.description ?? '');
      setScope(initial?.scope ?? 'store');
      setPicked(new Set(initial?.storeIds ?? []));
      setPerms(initial ? initial.permissions : emptyPerms());
    }
  }, [open, initial]);

  if (!open) return null;

  const toggleStore = (id: string) => setPicked((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { alert('Nama role wajib diisi.'); return; }
    if (scope === 'store' && picked.size === 0) {
      if (!confirm('Role outlet-level tanpa outlet. Lanjut?')) return;
    }
    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
      scope,
      storeIds: scope === 'store' ? Array.from(picked) : [],
      permissions: perms,
    });
  };

  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <form className="sp-modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <header className="sp-modal-head">
          <h3>{initial ? 'Edit Role' : 'Tambah Role'}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <div className="sp-grid">
            <label className="sp-field full">
              <span>Nama Role *</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="contoh: Manager Toko" required />
            </label>
            <label className="sp-field full">
              <span>Deskripsi</span>
              <input value={description} onChange={(e) => setDesc(e.target.value)} placeholder="Deskripsi singkat role" />
            </label>
            <label className="sp-field">
              <span>Scope</span>
              <select value={scope} onChange={(e) => setScope(e.target.value as Role['scope'])}>
                <option value="company">Company Level (semua outlet)</option>
                <option value="store">Outlet Level (per outlet)</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Status awal</span>
              <input value="Aktif" disabled />
            </label>
          </div>

          {scope === 'store' && (
            <div className="sp-assign-block">
              <div className="sp-assign-head">
                <h4><i className="fas fa-store"></i> Outlet yang diizinkan</h4>
                <span className="sp-assign-count">{picked.size} dipilih</span>
              </div>
              <div className="sp-assign-list">
                {stores.map((s) => {
                  const on = picked.has(s.id);
                  return (
                    <label key={s.id} className={`sp-assign-row ${on ? 'on' : ''}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleStore(s.id)} />
                      <i className="fas fa-store"></i>
                      <span>{s.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <footer className="sp-modal-foot">
          <small style={{ color: 'var(--text-muted)', marginRight: 'auto' }}>
            <i className="fas fa-circle-info"></i> Atur permission detail setelah role dibuat.
          </small>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="submit" className="btn btn-primary btn-sm">
            <i className="fas fa-save"></i> {initial ? 'Simpan' : 'Tambah Role'}
          </button>
        </footer>
      </form>
    </div>
  );
};

interface AssignRoleProps {
  open: boolean;
  user: { id: string; name: string; roleId: string } | null;
  roles: Role[];
  onClose: () => void;
  onSubmit: (roleId: string) => void;
}

export const AssignRoleModal: React.FC<AssignRoleProps> = ({ open, user, roles, onClose, onSubmit }) => {
  const [picked, setPicked] = useState<string>('');
  useEffect(() => { if (open) setPicked(user?.roleId ?? ''); }, [open, user]);
  if (!open || !user) return null;
  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
        <header className="sp-modal-head">
          <h3>Assign Role — {user.name}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <div className="role-radio-list">
            <label className={`role-radio ${picked === '' ? 'on' : ''}`}>
              <input type="radio" name="role" checked={picked === ''} onChange={() => setPicked('')} />
              <span className="dot"></span>
              <div>
                <strong>— Tanpa Role</strong>
                <small>User tidak punya hak akses modul</small>
              </div>
            </label>
            {roles.map((r) => (
              <label key={r.id} className={`role-radio ${picked === r.id ? 'on' : ''}`}>
                <input type="radio" name="role" checked={picked === r.id} onChange={() => setPicked(r.id)} />
                <span className="dot"></span>
                <div>
                  <strong>{r.name}</strong>
                  <small>
                    {r.scope === 'company' ? 'Company' : `Outlet (${r.storeIds.length})`}
                    {' · '}{r.userCount} user · {r.status}
                  </small>
                </div>
              </label>
            ))}
          </div>
        </div>
        <footer className="sp-modal-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onSubmit(picked)}>
            <i className="fas fa-check"></i> Simpan
          </button>
        </footer>
      </div>
    </div>
  );
};

interface AssignStoreProps {
  open: boolean;
  user: { id: string; name: string; storeIds: string[] } | null;
  stores: StoreOption[];
  onClose: () => void;
  onSubmit: (storeIds: string[]) => void;
}

export const AssignStoreModal: React.FC<AssignStoreProps> = ({ open, user, stores, onClose, onSubmit }) => {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  useEffect(() => { if (open && user) setPicked(new Set(user.storeIds)); }, [open, user]);
  if (!open || !user) return null;
  const toggle = (id: string) => setPicked((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
        <header className="sp-modal-head">
          <h3>Assign Outlet — {user.name}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
            Satu user dapat mengakses lebih dari satu outlet. Perubahan langsung tersinkronisasi.
          </p>
          <div className="sp-assign-list">
            {stores.map((s) => {
              const on = picked.has(s.id);
              return (
                <label key={s.id} className={`sp-assign-row ${on ? 'on' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggle(s.id)} />
                  <i className="fas fa-store"></i>
                  <span>{s.name}</span>
                </label>
              );
            })}
          </div>
        </div>
        <footer className="sp-modal-foot">
          <span style={{ color: 'var(--text-muted)', marginRight: 'auto', fontSize: 12 }}>
            <i className="fas fa-store"></i> {picked.size} outlet dipilih
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onSubmit(Array.from(picked))}>
            <i className="fas fa-check"></i> Simpan
          </button>
        </footer>
      </div>
    </div>
  );
};
