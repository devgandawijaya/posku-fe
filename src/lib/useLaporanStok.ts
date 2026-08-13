/** Laporan Stok hook — KPIs + chart + table. */
import { useMemo, useState } from 'react';
import type { Product } from './product.types';
import { mockProducts, mockStores, getStockByStore, getStockMovements } from './mockProducts';

export type LsRange = 'today' | '7d' | '30d' | 'mtd' | 'custom';

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
const monthStart = () => { const d = new Date(); d.setDate(1); return d.toISOString().slice(0, 10); };

const rangeBounds = (range: LsRange): { from: string; to: string } => {
  switch (range) {
    case 'today': return { from: today(), to: today() };
    case '7d':     return { from: daysAgo(6),  to: today() };
    case '30d':    return { from: daysAgo(29), to: today() };
    case 'mtd':    return { from: monthStart(), to: today() };
    case 'custom': return { from: daysAgo(6),   to: today() };
  }
};

export interface LaporanStokFilters {
  storeId: string;
  range: LsRange;
  dateFrom: string;
  dateTo: string;
  q: string;
  category: string;
}

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const rand = mulberry32(9);

export const useLaporanStok = () => {
  const [filters, setFilters] = useState<LaporanStokFilters>({
    storeId: 'all', range: '7d',
    dateFrom: daysAgo(6), dateTo: today(),
    q: '', category: 'all',
  });

  const applyRange = (range: LsRange) => {
    const { from, to } = rangeBounds(range);
    setFilters((f) => ({ ...f, range, dateFrom: from, dateTo: to }));
  };

  const kpi = useMemo(() => {
    let masuk = 0; let keluar = 0; let transfer = 0; let assetValue = 0; let sisa = 0;
    for (const p of mockProducts) {
      const moves = getStockMovements(p);
      for (const m of moves) {
        if (m.reason === 'masuk')  masuk += m.delta;
        if (m.reason === 'keluar') keluar += Math.abs(m.delta);
        if (m.reason === 'sale')   keluar += Math.abs(m.delta);
        if (m.reason === 'return') masuk += m.delta;
        if (m.reason === 'adjust') transfer += Math.abs(m.delta);
      }
      sisa += p.stock;
      assetValue += p.stock * p.cost;
    }
    return { masuk, keluar, sisa, assetValue, transfer };
  }, []);

  const lineSeries = useMemo(() => {
    const start = new Date(filters.dateFrom);
    const end = new Date(filters.dateTo);
    const days: Array<{ date: string; masuk: number; keluar: number }> = [];
    const startDate = start.getTime();
    const totalDays = Math.max(1, Math.round((end.getTime() - startDate) / 86_400_000) + 1);
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate + i * 86_400_000).toISOString().slice(0, 10);
      days.push({
        date: d,
        masuk: 20 + Math.floor(rand() * 80),
        keluar: 15 + Math.floor(rand() * 90),
      });
    }
    return days;
  }, [filters.dateFrom, filters.dateTo]);

  const fastSlow = useMemo(() => {
    // Fast = high sold / stock; slow = low sold / stock. Top 5 each.
    return [...mockProducts]
      .map((p) => {
        const moves = getStockMovements(p);
        const sold = moves.filter((m) => m.reason === 'sale' || m.reason === 'keluar').reduce((a, m) => a + Math.abs(m.delta), 0);
        const score = p.stock === 0 ? 0 : sold / Math.max(1, p.stock);
        return { p, score, sold };
      })
      .sort((a, b) => b.score - a.score);
  }, []);

  const topFast = fastSlow.slice(0, 5);
  const topSlow = fastSlow.slice(-5).reverse();

  const donutByStore = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of mockProducts) {
      for (const s of getStockByStore(p)) {
        const v = s.qty * p.cost;
        map.set(s.storeName, (map.get(s.storeName) ?? 0) + v);
      }
    }
    const entries = Array.from(map.entries());
    const total = entries.reduce((a, [, v]) => a + v, 0) || 1;
    const colors = ['#059669', '#10B981', '#0D9488', '#34D399', '#F59E0B'];
    return entries.map(([name, value], i) => ({ name, value, pct: (value / total) * 100, color: colors[i % colors.length] }));
  }, []);

  // Mutation table rows: per (product, store). Mocked deterministic.
  const mutationRows = useMemo(() => {
    const list: Array<{
      productId: string; sku: string; name: string; store: string;
      initial: number; masuk: number; keluar: number; transferIn: number; transferOut: number; adjustment: number;
      final: number; value: number;
    }> = [];
    for (const p of mockProducts) {
      const stockByStore = getStockByStore(p);
      for (const s of stockByStore) {
        const masuk = 5 + Math.floor(rand() * 30);
        const keluar = 3 + Math.floor(rand() * 25);
        const transferIn = Math.floor(rand() * 12);
        const transferOut = Math.floor(rand() * 8);
        const adjustment = (rand() > 0.85 ? -1 : 1) * Math.floor(rand() * 5);
        const initial = Math.max(0, s.qty - masuk + keluar - transferIn + transferOut - adjustment);
        list.push({
          productId: p.id, sku: p.sku, name: p.name, store: s.storeName,
          initial, masuk, keluar, transferIn, transferOut, adjustment,
          final: s.qty, value: s.qty * p.cost,
        });
      }
    }
    return list;
  }, []);

  const filteredRows = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mutationRows.filter((r) => {
      if (filters.storeId !== 'all' && r.store !== mockStores.find((s) => s.id === filters.storeId)?.name) return false;
      if (filters.category !== 'all') {
        const p = mockProducts.find((x) => x.id === r.productId);
        if (!p || p.category !== filters.category) return false;
      }
      if (q && !`${r.name} ${r.sku}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [mutationRows, filters]);

  const setF = <K extends keyof LaporanStokFilters>(k: K, v: LaporanStokFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const reset = () => setFilters({
    storeId: 'all', range: '7d', dateFrom: daysAgo(6), dateTo: today(),
    q: '', category: 'all',
  });

  return {
    filters, setF, applyRange, reset,
    kpi, lineSeries, topFast, topSlow, donutByStore,
    filteredRows, mutationRows,
  };
};

export type { Product };
export { mockStores };
