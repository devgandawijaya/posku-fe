/** Integrasi page hook. */
import { useMemo, useState } from 'react';
import type { Integration, IntegrationCategory, IntegrationStatus } from './integrasi.types';
import { mockIntegrations, mockStores, CATEGORIES } from './mockIntegrasi';
import { storageService } from '../services/storage.service';

export type IRole = 'owner' | 'admin' | 'manager' | 'staff';

const canAct = (role: IRole | undefined, action:
  | 'view' | 'connect' | 'disconnect' | 'configure' | 'delete' | 'export',
): boolean => {
  if (!role) return false;
  switch (action) {
    case 'view':        return true;
    case 'connect':     return role === 'owner' || role === 'admin';
    case 'disconnect':  return role === 'owner' || role === 'admin';
    case 'configure':   return role === 'owner' || role === 'admin';
    case 'delete':      return role === 'owner';
    case 'export':      return role !== 'staff';
  }
};

export const useIntegrasi = () => {
  const employee = storageService.getEmployee();
  const role = (employee?.role as IRole | undefined) ?? 'staff';
  const companyId = employee?.company_id ?? 1;

  const [items, setItems] = useState<Integration[]>(mockIntegrations);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'all' | IntegrationStatus>('all');
  const [cat, setCat] = useState<'all' | IntegrationCategory>('all');
  const [scope, setScope] = useState<'all' | 'company' | 'store'>('all');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items
      .filter((i) => i.companyId === companyId)
      .filter((i) => {
        if (cat !== 'all' && i.category !== cat) return false;
        if (status !== 'all' && i.status !== status) return false;
        if (scope !== 'all' && i.scope !== scope) return false;
        if (term) {
          const blob = `${i.displayName} ${i.provider} ${i.description}`.toLowerCase();
          if (!blob.includes(term)) return false;
        }
        return true;
      });
  }, [items, q, cat, status, scope, companyId]);

  // KPI by category (full list, bukan filter)
  const kpi = useMemo(() => {
    const total = items.length;
    const connected = items.filter((i) => i.status === 'connected').length;
    const error = items.filter((i) => i.status === 'error').length;
    const pending = items.filter((i) => i.status === 'pending').length;
    const disconnected = items.filter((i) => i.status === 'disconnected').length;
    return { total, connected, error, pending, disconnected };
  }, [items]);

  const byCategory = useMemo(() => {
    return CATEGORIES.map((c) => {
      const all = items.filter((i) => i.category === c.key);
      const on = all.filter((i) => i.status === 'connected').length;
      return { key: c.key, label: c.label, icon: c.icon, total: all.length, connected: on };
    });
  }, [items]);

  // === Actions ===
  const connect = (id: string) => {
    if (!canAct(role, 'connect')) return;
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, status: 'connected', installedAt: new Date().toISOString(), lastSyncAt: new Date().toISOString() } : i)));
  };
  const disconnect = (id: string) => {
    if (!canAct(role, 'disconnect')) return;
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, status: 'disconnected' } : i)));
  };
  const setIntegrationStatus = (id: string, s: IntegrationStatus) => {
    if (!canAct(role, 'configure')) return;
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, status: s } : i)));
  };
  const updateMeta = (id: string, meta: Array<{ key: string; value: string; sensitive?: boolean }>) => {
    if (!canAct(role, 'configure')) return;
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, meta } : i)));
  };
  const setScopeSt = (id: string, s: 'company' | 'store', storeIds: string[]) => {
    if (!canAct(role, 'configure')) return;
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, scope: s, storeIds: s === 'store' ? storeIds : [] } : i)));
  };
  const testConnection = (id: string): { ok: boolean; latencyMs: number; message: string } => {
    const i = items.find((x) => x.id === id);
    if (!i) return { ok: false, latencyMs: 0, message: 'Integration tidak ditemukan' };
    if (i.status !== 'connected') return { ok: false, latencyMs: 0, message: 'Belum connected' };
    const latencyMs = 80 + Math.floor(Math.random() * 320);
    return { ok: true, latencyMs, message: `Ping OK · ${latencyMs}ms` };
  };

  return {
    items, filtered, kpi, byCategory,
    q, setQ, status, setStatus, cat, setCat, scope, setScope,
    connect, disconnect, updateMeta, setScopeSt, setIntegrationStatus, testConnection,
    stores: mockStores, categories: CATEGORIES,
    role, can: canAct,
  };
};
