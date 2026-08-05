/** Daftar Produk page hook. */
import { useMemo, useState } from 'react';
import type { Product, ProductFilters } from './product.types';
import { mockProducts, getStockByStore, getSalesHistory } from './mockProducts';

const PAGE_SIZE = 10;

export type StockFilter = 'all' | 'available' | 'low' | 'out';

export interface ListFilters extends ProductFilters {
  stock: StockFilter;
  storeId: string;
}

export const useProductList = () => {
  const [filters, setFilters] = useState<ListFilters>({
    q: '', category: 'all', status: 'all',
    stock: 'all', storeId: 'all',
  });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockProducts.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.status !== 'all' && p.status !== filters.status) return false;
      if (filters.stock === 'out' && p.stock !== 0) return false;
      if (filters.stock === 'low' && (p.stock === 0 || p.stock >= 10)) return false;
      if (filters.stock === 'available' && p.stock < 10) return false;
      if (q && !(`${p.name} ${p.sku} ${p.barcode}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const kpi = useMemo(() => {
    const total = mockProducts.length;
    const active = mockProducts.filter((p) => p.status === 'active').length;
    const out = mockProducts.filter((p) => p.stock === 0).length;
    const value = mockProducts.reduce((a, p) => a + p.cost * p.stock, 0);
    return { total, active, out, value };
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

  const topSellers = useMemo(() => {
    return [...mockProducts]
      .map((p) => {
        const sold = getSalesHistory(p).reduce((a, s) => a + s.qty, 0);
        return { p, sold, revenue: sold * p.price };
      })
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5);
  }, []);

  const setF = <K extends keyof ListFilters>(k: K, v: ListFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };
  const reset = () => {
    setFilters({ q: '', category: 'all', status: 'all', stock: 'all', storeId: 'all' });
    setPage(1);
  };

  const toggleOne = (id: string) => setSelected((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleAll = () => setSelected((cur) => {
    if (slice.every((p) => cur.has(p.id))) return new Set();
    return new Set(slice.map((p) => p.id));
  });
  const clearSelection = () => setSelected(new Set());

  return {
    filtered, slice, page: safePage, totalPages, pageSize: PAGE_SIZE, setPage,
    filters, setF, reset,
    selected, toggleOne, toggleAll, clearSelection,
    kpi, byStore, topSellers,
  };
};
export type { Product };
