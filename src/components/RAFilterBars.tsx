import React from 'react';
import type { Role, RoleScope, RoleStatus } from '../lib/role-access.types';
import type { StoreOption } from '../lib/store.types';

interface RoleFilterProps {
  q: string;
  onQ: (s: string) => void;
  status: 'all' | RoleStatus;
  onStatus: (v: 'all' | RoleStatus) => void;
  scope: 'all' | RoleScope;
  onScope: (v: 'all' | RoleScope) => void;
  store: string;
  onStore: (id: string) => void;
  stores: StoreOption[];
}

export const RoleFilterBar: React.FC<RoleFilterProps> = (p) => (
  <div className="ra-filter">
    <div className="field">
      <span className="lbl">Search</span>
      <div className="search-wrap">
        <i className="fas fa-search"></i>
        <input value={p.q} onChange={(e) => p.onQ(e.target.value)} placeholder="Cari role…" />
        {p.q && <button type="button" className="clear" onClick={() => p.onQ('')}><i className="fas fa-xmark"></i></button>}
      </div>
    </div>
    <div className="field">
      <span className="lbl">Status</span>
      <select value={p.status} onChange={(e) => p.onStatus(e.target.value as RoleFilterProps['status'])}>
        <option value="all">Semua</option>
        <option value="aktif">Aktif</option>
        <option value="nonaktif">Nonaktif</option>
      </select>
    </div>
    <div className="field">
      <span className="lbl">Scope</span>
      <select value={p.scope} onChange={(e) => p.onScope(e.target.value as RoleFilterProps['scope'])}>
        <option value="all">Semua</option>
        <option value="company">Company</option>
        <option value="store">Outlet</option>
      </select>
    </div>
    <div className="field">
      <span className="lbl">Outlet</span>
      <select value={p.store} onChange={(e) => p.onStore(e.target.value)}>
        <option value="all">Semua outlet</option>
        {p.stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
  </div>
);

interface UserFilterProps {
  q: string;
  onQ: (s: string) => void;
  role: string;
  onRole: (v: string) => void;
  store: string;
  onStore: (id: string) => void;
  status: 'all' | 'aktif' | 'nonaktif';
  onStatus: (v: 'all' | 'aktif' | 'nonaktif') => void;
  roles: Role[];
  stores: StoreOption[];
}

export const UserFilterBar: React.FC<UserFilterProps> = (p) => (
  <div className="ra-filter">
    <div className="field">
      <span className="lbl">Search</span>
      <div className="search-wrap">
        <i className="fas fa-search"></i>
        <input value={p.q} onChange={(e) => p.onQ(e.target.value)} placeholder="Cari nama / username / email…" />
        {p.q && <button type="button" className="clear" onClick={() => p.onQ('')}><i className="fas fa-xmark"></i></button>}
      </div>
    </div>
    <div className="field">
      <span className="lbl">Role</span>
      <select value={p.role} onChange={(e) => p.onRole(e.target.value)}>
        <option value="all">Semua role</option>
        <option value="__none">Tanpa role</option>
        {p.roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
      </select>
    </div>
    <div className="field">
      <span className="lbl">Outlet</span>
      <select value={p.store} onChange={(e) => p.onStore(e.target.value)}>
        <option value="all">Semua outlet</option>
        {p.stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </div>
    <div className="field">
      <span className="lbl">Status</span>
      <select value={p.status} onChange={(e) => p.onStatus(e.target.value as UserFilterProps['status'])}>
        <option value="all">Semua</option>
        <option value="aktif">Aktif</option>
        <option value="nonaktif">Nonaktif</option>
      </select>
    </div>
  </div>
);
