/** Role & Access page hook. */
import { useMemo, useState } from 'react';
import type {
  Role, User, AuditEntry, RoleStatus, RoleScope,
  ModuleKey, Action, PermissionMatrix,
} from './role-access.types';
import { mockRoles, mockUsers, mockAudit, mockStores, MODULES, ACTIONS } from './mockRoleAccess';
import { storageService } from '../services/storage.service';

export type RaRole = 'owner' | 'admin' | 'manager' | 'staff';

const canAct = (role: RaRole | undefined, action:
  | 'view' | 'create' | 'edit' | 'delete' | 'assign' | 'toggle' | 'export',
): boolean => {
  if (!role) return false;
  switch (action) {
    case 'view':    return true;
    case 'create':  return role === 'owner';
    case 'edit':    return role === 'owner' || role === 'admin';
    case 'delete':  return role === 'owner';
    case 'assign':  return role === 'owner' || role === 'admin';
    case 'toggle':  return role === 'owner' || role === 'admin';
    case 'export':  return role !== 'staff';
  }
};

const PAGE = 8;

const totalPermissions = (pm: PermissionMatrix): number => {
  let n = 0;
  for (const m of Object.keys(pm)) for (const a of Object.keys(pm[m] ?? {})) if ((pm[m] as Record<string, boolean>)[a]) n++;
  return n;
};

const totalAllowed = (): number => MODULES.length * ACTIONS.length;

export const useRoleAccess = () => {
  const employee = storageService.getEmployee();
  const role = (employee?.role as RaRole | undefined) ?? 'staff';
  const companyId = employee?.company_id ?? 1;
  const allowedTotal = totalAllowed();

  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [audit, setAudit] = useState<AuditEntry[]>(mockAudit);

  const [tab, setTab] = useState<'role' | 'user' | 'audit'>('role');

  // === Role filters ===
  const [rQ, setRQ] = useState('');
  const [rStatus, setRStatus] = useState<'all' | RoleStatus>('all');
  const [rScope, setRScope] = useState<'all' | RoleScope>('all');
  const [rStore, setRStore] = useState<string>('all');
  const [rPage, setRPage] = useState(1);

  // === User filters ===
  const [uQ, setUQ] = useState('');
  const [uRole, setURole] = useState<string>('all');
  const [uStore, setUStore] = useState<string>('all');
  const [uStatus, setUStatus] = useState<'all' | 'aktif' | 'nonaktif'>('all');
  const [uPage, setUPage] = useState(1);

  // === Audit filter ===
  const [aQ, setAQ] = useState('');

  const filteredRoles = useMemo(() => {
    const term = rQ.trim().toLowerCase();
    return roles
      .filter((r) => r.companyId === companyId)
      .filter((r) => {
        if (rStatus !== 'all' && r.status !== rStatus) return false;
        if (rScope !== 'all' && r.scope !== rScope) return false;
        if (rStore !== 'all' && r.scope === 'store' && !r.storeIds.includes(rStore)) return false;
        if (term) {
          const blob = `${r.name} ${r.description ?? ''}`.toLowerCase();
          if (!blob.includes(term)) return false;
        }
        return true;
      });
  }, [roles, rQ, rStatus, rScope, rStore, companyId]);

  const filteredUsers = useMemo(() => {
    const term = uQ.trim().toLowerCase();
    return users
      .filter((u) => u.companyId === companyId)
      .filter((u) => {
        if (uRole !== 'all' && u.roleId !== uRole) return false;
        if (uStore !== 'all' && !u.storeIds.includes(uStore)) return false;
        if (uStatus !== 'all' && u.status !== uStatus) return false;
        if (term) {
          const blob = `${u.name} ${u.username} ${u.email}`.toLowerCase();
          if (!blob.includes(term)) return false;
        }
        return true;
      });
  }, [users, uQ, uRole, uStore, uStatus, companyId]);

  // === KPIs (scoped to filter) ===
  const kpi = useMemo(() => {
    const totalRole = filteredRoles.length;
    const roleAktif = filteredRoles.filter((r) => r.status === 'aktif').length;
    const roleNon = totalRole - roleAktif;
    const totalUser = filteredUsers.length;
    const userTanpaRole = filteredUsers.filter((u) => !u.roleId).length;
    return { totalRole, roleAktif, roleNon, totalUser, userTanpaRole };
  }, [filteredRoles, filteredUsers]);

  // === Charts ===
  const userByRole = useMemo(() => {
    return filteredRoles
      .map((r) => ({ name: r.name, count: filteredUsers.filter((u) => u.roleId === r.id).length }))
      .sort((a, b) => b.count - a.count);
  }, [filteredRoles, filteredUsers]);

  const userByStore = useMemo(() => {
    return mockStores.map((s) => ({
      name: s.name,
      count: filteredUsers.filter((u) => u.storeIds.includes(s.id)).length,
    }));
  }, [filteredUsers]);

  const permDist = useMemo(() => {
    return filteredRoles
      .filter((r) => r.status === 'aktif')
      .map((r) => ({
        name: r.name,
        granted: totalPermissions(r.permissions),
        total: allowedTotal,
        pct: (totalPermissions(r.permissions) / allowedTotal) * 100,
      }));
  }, [filteredRoles, allowedTotal]);

  const roleStatusDist = useMemo(() => {
    const a = filteredRoles.filter((r) => r.status === 'aktif').length;
    const n = filteredRoles.length - a;
    return [
      { label: 'Aktif', value: a, color: '#059669' },
      { label: 'Nonaktif', value: n, color: '#94A3B8' },
    ];
  }, [filteredRoles]);

  // === Pager ===
  const rTotalPages = Math.max(1, Math.ceil(filteredRoles.length / PAGE));
  const rSafe = Math.min(rPage, rTotalPages);
  const rSlice = filteredRoles.slice((rSafe - 1) * PAGE, rSafe * PAGE);

  const uTotalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE));
  const uSafe = Math.min(uPage, uTotalPages);
  const uSlice = filteredUsers.slice((uSafe - 1) * PAGE, uSafe * PAGE);

  const auditFiltered = useMemo(() => {
    const term = aQ.trim().toLowerCase();
    if (!term) return audit;
    return audit.filter((a) =>
      `${a.actorName} ${a.action} ${a.target} ${a.detail}`.toLowerCase().includes(term));
  }, [audit, aQ]);

  // === Mutasi ===
  const pushAudit = (entry: Omit<AuditEntry, 'id' | 'companyId' | 'at' | 'actorName' | 'target'>) => {
    setAudit((cur) => [{
      ...entry,
      id: `A-${String(cur.length + 1).padStart(4, '0')}`,
      companyId,
      actorName: employee?.name ?? 'System',
      target: '—',
      at: new Date().toISOString(),
    }, ...cur].slice(0, 50));
  };

  const addRole = (input: Pick<Role, 'name' | 'description' | 'scope' | 'storeIds' | 'permissions'>) => {
    if (!canAct(role, 'create')) return null;
    const id = `role-${input.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    const created: Role = {
      ...input,
      id,
      companyId,
      status: 'aktif',
      isSystem: false,
      userCount: 0,
      createdAt: new Date().toISOString(),
    };
    setRoles((cur) => [created, ...cur]);
    pushAudit({ action: 'role_create', detail: `Buat role "${input.name}"` });
    return created;
  };

  const updateRole = (id: string, patch: Partial<Role>) => {
    if (!canAct(role, 'edit')) return;
    setRoles((cur) => cur.map((r) => (r.id === id ? { ...r, ...patch } : r)));
    const r = roles.find((x) => x.id === id);
    if (r) pushAudit({ action: 'role_update', detail: `Update role "${r.name}"` });
  };

  const cloneRole = (id: string) => {
    if (!canAct(role, 'create')) return null;
    const src = roles.find((r) => r.id === id);
    if (!src) return null;
    const newId = `role-${src.name.toLowerCase().replace(/\s+/g, '-')}-copy-${Date.now()}`;
    const cloned: Role = {
      ...src,
      id: newId,
      isSystem: false,
      userCount: 0,
      name: `${src.name} (Copy)`,
      createdAt: new Date().toISOString(),
    };
    setRoles((cur) => [cloned, ...cur]);
    pushAudit({ action: 'role_create', detail: `Duplicate role "${src.name}"` });
    return cloned;
  };

  const toggleRole = (id: string) => {
    if (!canAct(role, 'toggle')) return;
    setRoles((cur) => cur.map((r) => (r.id === id ? { ...r, status: r.status === 'aktif' ? 'nonaktif' : 'aktif' } : r)));
    const r = roles.find((x) => x.id === id);
    if (r) pushAudit({ action: 'role_toggle', detail: `Toggle role "${r.name}"` });
  };

  const deleteRole = (id: string) => {
    if (!canAct(role, 'delete')) return;
    const tgt = roles.find((r) => r.id === id);
    if (tgt?.isSystem) return; // never
    setRoles((cur) => cur.filter((r) => r.id !== id));
    setUsers((cur) => cur.map((u) => (u.roleId === id ? { ...u, roleId: '' } : u)));
    if (tgt) pushAudit({ action: 'role_delete', detail: `Hapus role "${tgt.name}"` });
  };

  const setPermission = (id: string, mod: ModuleKey, act: Action, val: boolean) => {
    if (!canAct(role, 'edit')) return;
    setRoles((cur) => cur.map((r) => {
      if (r.id !== id) return r;
      const pm = { ...r.permissions };
      pm[mod] = { ...(pm[mod] ?? {}), [act]: val };
      return { ...r, permissions: pm };
    }));
  };

  const assignUserRole = (userId: string, roleId: string) => {
    if (!canAct(role, 'assign')) return;
    setUsers((cur) => cur.map((u) => (u.id === userId ? { ...u, roleId } : u)));
    // sync denormalized count
    setRoles((cur) => cur.map((r) => {
      const c = users.filter((u) => (u.id === userId ? roleId : u.roleId) === r.id).length;
      return { ...r, userCount: c };
    }));
    const u = users.find((x) => x.id === userId);
    const r = roles.find((x) => x.id === roleId);
    if (u && r) pushAudit({ action: 'user_assign', detail: `Assign user "${u.name}" ke role "${r.name}"` });
  };

  const assignUserStores = (userId: string, storeIds: string[]) => {
    if (!canAct(role, 'assign')) return;
    setUsers((cur) => cur.map((u) => (u.id === userId ? { ...u, storeIds } : u)));
    const u = users.find((x) => x.id === userId);
    if (u) pushAudit({ action: 'store_assign', detail: `Update outlet user "${u.name}" (${storeIds.length} outlet)` });
  };

  const toggleUserStatus = (id: string) => {
    if (!canAct(role, 'toggle')) return;
    setUsers((cur) => cur.map((u) => (u.id === id ? { ...u, status: u.status === 'aktif' ? 'nonaktif' : 'aktif' } : u)));
  };

  return {
    // state
    tab, setTab,
    // role
    rQ, setRQ, rStatus, setRStatus, rScope, setRScope, rStore, setRStore,
    rPage: rSafe, rTotalPages, rSlice, rPageSize: PAGE, setRPage: setRPage,
    // user
    uQ, setUQ, uRole, setURole, uStore, setUStore, uStatus, setUStatus,
    uPage: uSafe, uTotalPages, uSlice, uPageSize: PAGE, setUPage: setUPage,
    // audit
    aQ, setAQ, auditFiltered,
    // data
    roles, users, audit, filteredRoles, filteredUsers,
    kpi, userByRole, userByStore, permDist, roleStatusDist,
    // mutasi
    addRole, updateRole, cloneRole, toggleRole, deleteRole, setPermission,
    assignUserRole, assignUserStores, toggleUserStatus,
    // constants
    stores: mockStores, modules: MODULES, actions: ACTIONS, allowedTotal,
    role, can: canAct,
  };
};
