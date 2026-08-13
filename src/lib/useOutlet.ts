/** Outlet page hook. */
import { useMemo, useState } from 'react';
import type { Outlet, OutletStatus } from './outlet.types';
import { mockOutlets } from './mockOutlet';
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
const rand = mulberry32(53);

export type Role = 'owner' | 'admin' | 'manager' | 'staff';

const can = (role: Role | undefined, action:
  | 'view' | 'create' | 'edit' | 'delete' | 'toggle' | 'export',
): boolean => {
  if (!role) return false;
  switch (action) {
    case 'view':    return true;
    case 'create':  return role === 'owner';
    case 'edit':    return role === 'owner' || role === 'admin';
    case 'delete':  return role === 'owner';
    case 'toggle':  return role === 'owner' || role === 'admin';
    case 'export':  return role !== 'staff';
  }
};

// "Outlet baru" window — 90 hari terakhir.
const NEW_WINDOW_DAYS = 90;

export const useOutlet = () => {
  const employee = storageService.getEmployee();
  const role = (employee?.role as Role | undefined) ?? 'staff';
  const companyId = employee?.company_id ?? 1;

  const [items, setItems] = useState<Outlet[]>(mockOutlets);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'all' | OutletStatus>('all');
  const [trxFilter, setTrxFilter] = useState<'all' | 'with' | 'without'>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items
      .filter((o) => o.companyId === companyId)
      .filter((o) => {
        if (status !== 'all' && o.status !== status) return false;
        if (trxFilter === 'with' && o.totalTransactions === 0) return false;
        if (trxFilter === 'without' && o.totalTransactions > 0) return false;
        if (term) {
          const blob = `${o.name} ${o.code} ${o.managerName} ${o.address} ${o.phone}`.toLowerCase();
          if (!blob.includes(term)) return false;
        }
        return true;
      });
  }, [items, q, status, trxFilter, companyId]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // KPI scoped ke hasil filter (semua).
  const kpi = useMemo(() => {
    const total = filtered.length;
    const aktif = filtered.filter((o) => o.status === 'aktif').length;
    const nonaktif = total - aktif;
    const cutoff = Date.now() - NEW_WINDOW_DAYS * 86_400_000;
    const newOutlets = filtered.filter((o) => new Date(o.openedAt).getTime() >= cutoff).length;
    const activeWithTrx = filtered.filter((o) => o.status === 'aktif' && o.totalTransactions > 0).length;
    const activeNoTrx = filtered.filter((o) => o.status === 'aktif' && o.totalTransactions === 0).length;
    return { total, aktif, nonaktif, newOutlets, activeWithTrx, activeNoTrx };
  }, [filtered]);

  // === Charts ===

  // Penjualan per outlet (top N) — horizontal bar.
  const salesByOutlet = useMemo(() => {
    return [...filtered]
      .filter((o) => o.totalSales > 0)
      .sort((a, b) => b.totalSales - a.totalSales)
      .slice(0, 8)
      .map((o) => ({ name: o.name, sales: o.totalSales }));
  }, [filtered]);

  // Transaksi per outlet.
  const trxByOutlet = useMemo(() => {
    return [...filtered]
      .filter((o) => o.totalTransactions > 0)
      .sort((a, b) => b.totalTransactions - a.totalTransactions)
      .slice(0, 8)
      .map((o) => ({ name: o.name, trx: o.totalTransactions }));
  }, [filtered]);

  // Trend penjualan 12 bulan — agregat seluruh outlet.
  const salesTrend = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      label: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][i],
      nominal: 80_000_000 + Math.floor(rand() * 320_000_000),
    }));
  }, []);

  // Status: aktif vs nonaktif (donut).
  const statusDist = useMemo(() => {
    const aktif = filtered.filter((o) => o.status === 'aktif').length;
    const nonaktif = filtered.length - aktif;
    return [
      { label: 'Aktif', value: aktif, color: '#059669' },
      { label: 'Nonaktif', value: nonaktif, color: '#94A3B8' },
    ];
  }, [filtered]);

  // Outlet dgn trx vs tanpa trx (bar stacked).
  const trxDist = useMemo(() => {
    const withTrx = filtered.filter((o) => o.totalTransactions > 0).length;
    const noTrx = filtered.length - withTrx;
    return { withTrx, noTrx };
  }, [filtered]);

  // Outlet baru per bulan (12 bulan terakhir).
  const newOutletTrend = useMemo(() => {
    const out: Array<{ month: string; count: number }> = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    for (let i = 0; i < 12; i++) {
      out.push({ month: months[i], count: Math.floor(rand() * 3) });
    }
    return out;
  }, []);

  // === Actions ===
  const setSearch = (s: string) => { setQ(s); setPage(1); };
  const setStatusFilter = (v: 'all' | OutletStatus) => { setStatus(v); setPage(1); };
  const setTrxType = (v: 'all' | 'with' | 'without') => { setTrxFilter(v); setPage(1); };

  const addOutlet = (input: Omit<Outlet, 'id' | 'code' | 'companyId' | 'totalSales' | 'totalTransactions' | 'lastTransactionAt' | 'employees'>) => {
    if (!can(role, 'create')) return null;
    const nextNo = items.length + 1;
    const created: Outlet = {
      ...input,
      id: `OUT-${String(nextNo).padStart(4, '0')}`,
      companyId,
      code: `OUT${String(100 + nextNo).padStart(3, '0')}`,
      totalSales: 0,
      totalTransactions: 0,
      employees: 0,
    };
    setItems((cur) => [created, ...cur]);
    return created;
  };

  const updateOutlet = (id: string, patch: Partial<Outlet>) => {
    if (!can(role, 'edit')) return;
    setItems((cur) => cur.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };

  const toggleStatus = (id: string) => {
    if (!can(role, 'toggle')) return;
    setItems((cur) => cur.map((o) => (o.id === id ? { ...o, status: o.status === 'aktif' ? 'nonaktif' : 'aktif' } : o)));
  };

  const deleteOutlet = (id: string) => {
    if (!can(role, 'delete')) return;
    setItems((cur) => cur.filter((o) => o.id !== id));
  };

  return {
    items, slice, page: safePage, totalPages, pageSize: PAGE_SIZE, setPage,
    q, setSearch,
    status, setStatusFilter,
    trxFilter, setTrxType,
    kpi, salesByOutlet, trxByOutlet, salesTrend, statusDist, trxDist, newOutletTrend,
    addOutlet, updateOutlet, toggleStatus, deleteOutlet,
    role, can,
  };
};
