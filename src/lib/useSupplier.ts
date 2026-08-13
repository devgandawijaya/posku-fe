/** Supplier page hook. */
import { useEffect, useMemo, useState } from 'react';
import type { Supplier, SupplierStatus } from './supplier.types';
import { mockSuppliers, mockStores } from './mockSupplier';
import { storageService } from '../services/storage.service';

const PAGE_SIZE = 8;

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const rand = mulberry32(31);

export type Role = 'owner' | 'admin' | 'manager' | 'staff';

const can = (role: Role | undefined, action:
  | 'view' | 'create' | 'edit' | 'delete' | 'assign' | 'toggle',
): boolean => {
  if (!role) return false;
  switch (action) {
    case 'view':    return true;
    case 'create':  return role === 'owner' || role === 'admin';
    case 'edit':    return role !== 'staff';
    case 'delete':  return role === 'owner';
    case 'assign':  return role === 'owner' || role === 'admin' || role === 'manager';
    case 'toggle':  return role !== 'staff';
  }
};

export const useSupplier = () => {
  const employee = storageService.getEmployee();
  const role = (employee?.role as Role | undefined) ?? 'staff';
  const companyId = employee?.company_id ?? 1;
  const scopedStoreId = employee?.store?.id != null ? String(employee.store.id) : null;

  const [items, setItems] = useState<Supplier[]>(mockSuppliers);
  const [q, setQ] = useState('');
  const [storeId, setStoreId] = useState<string>('all');
  const [status, setStatus] = useState<'all' | SupplierStatus>('all');
  const [page, setPage] = useState(1);

  // Default store scope for non-owner roles.
  useEffect(() => {
    if (role === 'staff' && scopedStoreId) setStoreId(scopedStoreId);
  }, [role, scopedStoreId]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items
      .filter((s) => s.companyId === companyId)
      .filter((s) => {
        if (storeId !== 'all' && !s.assignedStoreIds.includes(storeId)) return false;
        if (status !== 'all' && s.status !== status) return false;
        if (term) {
          const blob = `${s.name} ${s.code} ${s.contactPerson} ${s.phone} ${s.category}`.toLowerCase();
          if (!blob.includes(term)) return false;
        }
        return true;
      });
  }, [items, q, storeId, status, companyId]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const kpi = useMemo(() => {
    const total = filtered.length;
    const aktif = filtered.filter((s) => s.status === 'aktif').length;
    const nonaktif = total - aktif;
    const totalPurchases = filtered.reduce((a, s) => a + s.totalPurchases, 0);
    return { total, aktif, nonaktif, totalPurchases };
  }, [filtered]);

  const purchaseTrend = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      week: i + 1,
      nominal: 20_000_000 + Math.floor(rand() * 80_000_000),
    }));
  }, []);

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of filtered) map.set(s.category, (map.get(s.category) ?? 0) + 1);
    const entries = Array.from(map.entries());
    const total = entries.reduce((a, [, n]) => a + n, 0) || 1;
    const palette = ['#059669', '#0EA5E9', '#F59E0B', '#8B5CF6', '#EC4899', '#64748B', '#10B981', '#F43F5E'];
    return entries.map(([category, n], i) => ({
      category, count: n, pct: (n / total) * 100, color: palette[i % palette.length],
    }));
  }, [filtered]);

  const setSearch = (s: string) => { setQ(s); setPage(1); };
  const setBranch = (id: string) => { setStoreId(id); setPage(1); };
  const setStatusFilter = (v: 'all' | SupplierStatus) => { setStatus(v); setPage(1); };

  const addSupplier = (input: Omit<Supplier, 'id' | 'code' | 'companyId' | 'createdAt' | 'totalProducts' | 'totalPurchases' | 'status' | 'lastOrderAt'>) => {
    if (!can(role, 'create')) return null;
    const nextNo = items.length + 1;
    const created: Supplier = {
      ...input,
      id: `SUP-${String(nextNo).padStart(4, '0')}`,
      companyId,
      code: `SUP${String(1000 + nextNo)}`,
      createdAt: new Date().toISOString(),
      totalProducts: 0,
      totalPurchases: 0,
      status: 'aktif',
    };
    setItems((cur) => [created, ...cur]);
    return created;
  };

  const updateSupplier = (id: string, patch: Partial<Supplier>) => {
    if (!can(role, 'edit')) return;
    setItems((cur) => cur.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const toggleStatus = (id: string) => {
    if (!can(role, 'toggle')) return;
    setItems((cur) => cur.map((s) => (s.id === id ? { ...s, status: s.status === 'aktif' ? 'nonaktif' : 'aktif' } : s)));
  };

  const assignStores = (id: string, storeIds: string[]) => {
    if (!can(role, 'assign')) return;
    setItems((cur) => cur.map((s) => (s.id === id ? { ...s, assignedStoreIds: storeIds } : s)));
  };

  const deleteSupplier = (id: string) => {
    if (!can(role, 'delete')) return;
    setItems((cur) => cur.filter((s) => s.id !== id));
  };

  return {
    items, slice, page: safePage, totalPages, pageSize: PAGE_SIZE, setPage,
    q, setSearch, storeId, setBranch,
    status, setStatusFilter,
    kpi, purchaseTrend, byCategory,
    addSupplier, updateSupplier, toggleStatus, assignStores, deleteSupplier,
    stores: mockStores,
    role, can,
  };
};
