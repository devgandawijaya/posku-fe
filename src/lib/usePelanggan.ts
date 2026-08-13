/** Pelanggan page hook. */
import { useMemo, useState } from 'react';
import type { Customer, Tier } from './pelanggan.types';
import { mockCustomers, mockStores } from './mockPelanggan';

const PAGE_SIZE = 10;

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

export const usePelanggan = () => {
  const [q, setQ] = useState('');
  const [storeId, setStoreId] = useState<string>('all');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return mockCustomers.filter((c) => {
      if (storeId !== 'all' && !c.registeredStoreIds.includes(storeId)) return false;
      if (term) {
        const blob = `${c.name} ${c.email} ${c.phone} ${c.memberCode}`.toLowerCase();
        if (!blob.includes(term)) return false;
      }
      return true;
    });
  }, [q, storeId]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const kpi = useMemo(() => {
    const total = mockCustomers.length;
    const monthStart = new Date(); monthStart.setDate(1);
    const newThisMonth = mockCustomers.filter((c) => new Date(c.joinedAt) >= monthStart).length;
    const totalTrx = mockCustomers.reduce((a, c) => a + c.totalTransactions, 0);
    const avgCLV = total ? mockCustomers.reduce((a, c) => a + c.totalSpent, 0) / total : 0;
    return { total, newThisMonth, totalTrx, avgCLV };
  }, []);

  const growthSeries = useMemo(() => {
    // 14-day new customer registrations
    return Array.from({ length: 14 }, (_, i) => ({
      day: i + 1,
      baru: 1 + Math.floor(rand() * 8),
    }));
  }, []);

  const tierDist = useMemo(() => {
    const map = new Map<Tier, number>();
    for (const c of mockCustomers) map.set(c.tier, (map.get(c.tier) ?? 0) + 1);
    const entries = Array.from(map.entries());
    const total = entries.reduce((a, [, n]) => a + n, 0) || 1;
    const colors: Record<Tier, string> = { bronze: '#B45309', silver: '#94A3B8', gold: '#F59E0B', vip: '#10B981' };
    return entries.map(([tier, n]) => ({ tier, count: n, pct: (n / total) * 100, color: colors[tier] }));
  }, []);

  const setSearch = (s: string) => { setQ(s); setPage(1); };
  const setBranch = (id: string) => { setStoreId(id); setPage(1); };

  const toggleOne = (id: string) => setSelected((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleAll = () => setSelected((cur) => {
    if (slice.every((c) => cur.has(c.id))) return new Set();
    return new Set(slice.map((c) => c.id));
  });
  const clearSelection = () => setSelected(new Set());

  return {
    customers: mockCustomers,
    filtered, slice, page: safePage, totalPages, pageSize: PAGE_SIZE, setPage,
    q, setSearch, storeId, setBranch,
    selected, toggleOne, toggleAll, clearSelection,
    kpi, growthSeries, tierDist,
    stores: mockStores,
  };
};

export type { Customer };
