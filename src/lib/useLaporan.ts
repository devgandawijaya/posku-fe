/** Laporan Penjualan hook. */
import { useMemo, useState } from 'react';
import type { Transaction } from './transaction.types';
import { mockTransactions, mockStores } from './mockTransactions';

export type LaporanRange = 'today' | '7d' | '30d' | 'mtd' | 'custom';

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
const monthStart = () => { const d = new Date(); d.setDate(1); return d.toISOString().slice(0, 10); };

export interface LaporanFilters {
  storeId: string;
  range: LaporanRange;
  dateFrom: string;
  dateTo: string;
  q: string;
  payment: string;
  status: string;
}

const rangeBounds = (range: LaporanRange): { from: string; to: string } => {
  switch (range) {
    case 'today': return { from: today(), to: today() };
    case '7d':     return { from: daysAgo(6),  to: today() };
    case '30d':    return { from: daysAgo(29), to: today() };
    case 'mtd':    return { from: monthStart(), to: today() };
    case 'custom': return { from: daysAgo(7),   to: today() };
  }
};

export const useLaporan = () => {
  const [filters, setFilters] = useState<LaporanFilters>({
    storeId: 'all',
    range: '7d',
    dateFrom: daysAgo(6),
    dateTo: today(),
    q: '',
    payment: 'all',
    status: 'all',
  });

  const applyRange = (range: LaporanRange) => {
    const { from, to } = rangeBounds(range);
    setFilters((f) => ({ ...f, range, dateFrom: from, dateTo: to }));
  };

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockTransactions.filter((t) => {
      const d = t.date.slice(0, 10);
      if (filters.dateFrom && d < filters.dateFrom) return false;
      if (filters.dateTo   && d > filters.dateTo)   return false;
      if (filters.storeId !== 'all' && t.storeId !== filters.storeId) return false;
      if (filters.payment !== 'all' && t.payment !== filters.payment) return false;
      if (filters.status  !== 'all' && t.status  !== filters.status)  return false;
      if (q && !(`${t.id} ${t.invoiceNo} ${t.cashier} ${t.store}`.toLowerCase().includes(q))) return false;
      if (t.status === 'void') return false;            // exclude void from revenue
      return true;
    });
  }, [filters]);

  const kpi = useMemo(() => {
    const total = filtered.reduce((a, t) => a + t.total, 0);
    const orders = filtered.length;
    const aov = orders ? total / orders : 0;
    // Net profit: 32.7% margin assumed (mirrors dashboard)
    const net = Math.round(total * 0.327);
    // per-store revenue
    const byStoreMap = new Map<string, { revenue: number; orders: number }>();
    for (const t of filtered) {
      const cur = byStoreMap.get(t.store) ?? { revenue: 0, orders: 0 };
      cur.revenue += t.total;
      cur.orders += 1;
      byStoreMap.set(t.store, cur);
    }
    const storeCount = byStoreMap.size || 1;
    const avgPerStore = total / storeCount;
    return { total, orders, aov, net, avgPerStore, byStoreMap };
  }, [filtered]);

  const lineSeries = useMemo(() => {
    // aggregate by date (use dateFrom..dateTo range)
    const start = new Date(filters.dateFrom);
    const end = new Date(filters.dateTo);
    const days: Array<{ date: string; omzet: number }> = [];
    const map = new Map<string, number>();
    for (const t of filtered) {
      const k = t.date.slice(0, 10);
      map.set(k, (map.get(k) ?? 0) + t.total);
    }
    const cur = new Date(start);
    while (cur <= end) {
      const k = cur.toISOString().slice(0, 10);
      days.push({ date: k, omzet: map.get(k) ?? 0 });
      cur.setDate(cur.getDate() + 1);
    }
    return days;
  }, [filtered, filters.dateFrom, filters.dateTo]);

  const groupedByStore = useMemo(() => {
    const stores = new Map<string, { omzet: number; trx: number }>();
    for (const t of filtered) {
      const cur = stores.get(t.store) ?? { omzet: 0, trx: 0 };
      cur.omzet += t.total;
      cur.trx += 1;
      stores.set(t.store, cur);
    }
    return Array.from(stores.entries()).map(([name, v]) => ({ name, ...v }));
  }, [filtered]);

  const donutByPayment = useMemo(() => {
    const map = new Map<string, number>();
    for (const t of filtered) {
      map.set(t.payment, (map.get(t.payment) ?? 0) + t.total);
    }
    const entries = Array.from(map.entries());
    const total = entries.reduce((a, [, v]) => a + v, 0) || 1;
    const colors = ['#059669', '#10B981', '#0D9488', '#34D399', '#F59E0B'];
    return entries.map(([method, amount], i) => ({ method, amount, pct: (amount / total) * 100, color: colors[i % colors.length] }));
  }, [filtered]);

  const setF = <K extends keyof LaporanFilters>(k: K, v: LaporanFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const reset = () => setFilters({
    storeId: 'all', range: '7d', dateFrom: daysAgo(6), dateTo: today(),
    q: '', payment: 'all', status: 'all',
  });

  return {
    filtered, filters, setF, applyRange, reset,
    kpi, lineSeries, groupedByStore, donutByPayment,
    stores: mockStores,
  };
};

export type { Transaction };
