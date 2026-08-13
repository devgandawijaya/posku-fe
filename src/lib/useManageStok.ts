/** Manage Stok hook — KPIs, charts, filters. */
import { useMemo, useState } from 'react';
import type { Product } from './product.types';
import { mockProducts, mockStores, getStockByStore } from './mockProducts';

export type StockStatus = 'all' | 'normal' | 'low' | 'out';

export interface ManageStokFilters {
  q: string;
  status: StockStatus;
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

const dayRand = mulberry32(7);

const inOutSeries = Array.from({ length: 14 }, (_, i) => {
  const masuk  = 30 + Math.floor(dayRand() * 70);
  const keluar = 25 + Math.floor(dayRand() * 80);
  return { day: i + 1, masuk, keluar };
});

export const useManageStok = () => {
  const [filters, setFilters] = useState<ManageStokFilters>({ q: '', status: 'all', category: 'all' });
  const [storeId, setStoreId] = useState<string>('all');
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // KPI across all products
  const kpi = useMemo(() => {
    const totalProducts = mockProducts.length;
    const normal = mockProducts.filter((p) => p.stock >= 10).length;
    const low = mockProducts.filter((p) => p.stock > 0 && p.stock < 10).length;
    const out = mockProducts.filter((p) => p.stock === 0).length;
    const assetValue = mockProducts.reduce((a, p) => a + p.cost * p.stock, 0);
    return { totalProducts, normal, low, out, assetValue };
  }, []);

  const byStore = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of mockProducts) {
      const stockByStore = getStockByStore(p);
      for (const s of stockByStore) {
        m.set(s.storeName, (m.get(s.storeName) ?? 0) + s.qty);
      }
    }
    return Array.from(m.entries());
  }, []);

  // Movement per product — sum masuk & keluar across all products, per day
  const inOutData = useMemo(() => inOutSeries, []);

  // Filtered rows
  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockProducts.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.status === 'out' && p.stock !== 0) return false;
      if (filters.status === 'low' && (p.stock === 0 || p.stock >= 10)) return false;
      if (filters.status === 'normal' && p.stock < 10) return false;
      if (q && !`${p.name} ${p.sku} ${p.barcode}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [filters]);

  const setF = <K extends keyof ManageStokFilters>(k: K, v: ManageStokFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const reset = () => setFilters({ q: '', status: 'all', category: 'all' });

  const toggleOne = (id: string) => setSelected((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleAll = () => setSelected((cur) => {
    if (filtered.every((p) => cur.has(p.id))) return new Set();
    return new Set(filtered.map((p) => p.id));
  });
  const clearSelection = () => setSelected(new Set());

  return {
    products: mockProducts,
    filtered,
    filters, setF, reset,
    storeId, setStoreId,
    selected, toggleOne, toggleAll, clearSelection,
    kpi, byStore, inOutData,
  };
};

export type { Product };
export { mockStores };
