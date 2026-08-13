/** Return list filter + summary + chart data. */
import { useMemo, useState } from 'react';
import type { ReturnFilters, RReason, RStatus, RStockFate } from './retur.types';
import { mockReturns } from './mockReturns';

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

export const useReturnList = () => {
  const [filters, setFilters] = useState<ReturnFilters>({
    dateFrom: daysAgo(7), dateTo: today(),
    storeId: 'all', shift: 'all', cashier: 'all',
    status: 'all', reason: 'all', q: '',
  });

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockReturns.filter((r) => {
      const d = r.date.slice(0, 10);
      if (filters.dateFrom && d < filters.dateFrom) return false;
      if (filters.dateTo   && d > filters.dateTo)   return false;
      if (filters.storeId !== 'all' && r.storeId !== filters.storeId) return false;
      if (filters.shift   !== 'all' && r.shift   !== filters.shift)   return false;
      if (filters.cashier !== 'all' && r.cashier !== filters.cashier) return false;
      if (filters.status  !== 'all' && r.status  !== filters.status)  return false;
      if (filters.reason  !== 'all' && r.reason  !== filters.reason)  return false;
      if (q && !(`${r.id} ${r.originInvoice} ${r.customer}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [filters]);

  const summary = useMemo(() => {
    const total = filtered.length;
    const nominal = filtered.reduce((a, r) => a + r.total, 0);
    const pending = filtered.filter((r) => r.status === 'pending').length;
    const approved = filtered.filter((r) => r.status === 'approved' || r.status === 'processing').length;
    return { total, nominal, pending, approved };
  }, [filtered]);

  const byReason = useMemo(() => {
    const map = new Map<RReason, number>();
    for (const r of filtered) map.set(r.reason, (map.get(r.reason) ?? 0) + r.total);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [filtered]);

  const byStatus = useMemo(() => {
    const map = new Map<RStatus, number>();
    for (const r of filtered) map.set(r.status, (map.get(r.status) ?? 0) + 1);
    return Array.from(map.entries());
  }, [filtered]);

  const byStockFate = useMemo(() => {
    const map = new Map<RStockFate, { qty: number; nominal: number }>();
    for (const r of filtered) {
      for (const it of r.items) {
        const cur = map.get(it.fate) ?? { qty: 0, nominal: 0 };
        cur.qty += it.qty;
        cur.nominal += it.price * it.qty;
        map.set(it.fate, cur);
      }
    }
    return Array.from(map.entries());
  }, [filtered]);

  const setF = <K extends keyof ReturnFilters>(k: K, v: ReturnFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };

  const reset = () => {
    setFilters({
      dateFrom: daysAgo(7), dateTo: today(),
      storeId: 'all', shift: 'all', cashier: 'all',
      status: 'all', reason: 'all', q: '',
    });
  };

  return { filtered, filters, setF, reset, summary, byReason, byStatus, byStockFate };
};
