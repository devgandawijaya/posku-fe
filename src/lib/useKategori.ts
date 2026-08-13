/** Kategori page hook with search, filter, summary, charts. */
import { useMemo, useState } from 'react';
import type { Category, KategoriFilters } from './kategori.types';
import { mockCategories, mockStores } from './mockKategori';

const DONUT_COLORS = ['#059669', '#10B981', '#34D399', '#0D9488', '#F59E0B', '#6366F1', '#A78BFA', '#EC4899'];
const STORE_COLORS = ['#059669', '#10B981', '#0D9488', '#6366F1'];

export const useKategori = () => {
  const [filters, setFilters] = useState<KategoriFilters>({ q: '', status: 'all', storeId: 'all' });
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['K-001', 'K-002']));
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // Tree rows: each root + its subs, filtered by status/store/q
  const rows = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockCategories
      .filter((c) => c.parentId === null)
      .filter((c) => {
        if (filters.status !== 'all' && c.status !== filters.status) return false;
        if (filters.storeId !== 'all') {
          if (c.storeIds !== 'all' && !c.storeIds.includes(filters.storeId)) return false;
        }
        if (q && !`${c.name} ${c.code}`.toLowerCase().includes(q)) {
          // include only if any sub matches
          const subs = mockCategories.filter((s) => s.parentId === c.id);
          if (!subs.some((s) => `${s.name} ${s.code}`.toLowerCase().includes(q))) return false;
        }
        return true;
      });
  }, [filters]);

  const visibleRows = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const out: Array<{ kind: 'root' | 'sub'; cat: Category }> = [];
    for (const r of rows) {
      out.push({ kind: 'root', cat: r });
      if (expanded.has(r.id)) {
        const subs = mockCategories.filter((s) => s.parentId === r.id);
        for (const s of subs) {
          if (filters.status !== 'all' && s.status !== filters.status) continue;
          if (filters.storeId !== 'all' && s.storeIds !== 'all' && !s.storeIds.includes(filters.storeId)) continue;
          if (q && !`${s.name} ${s.code}`.toLowerCase().includes(q)) continue;
          out.push({ kind: 'sub', cat: s });
        }
      }
    }
    return out;
  }, [rows, expanded, filters]);

  const summary = useMemo(() => {
    const total = mockCategories.length;
    const sorted = [...mockCategories].sort((a, b) => b.totalOmzet - a.totalOmzet);
    const top = sorted[0];
    const omzet = mockCategories.reduce((a, c) => a + c.totalOmzet, 0);
    return { total, topName: top?.name ?? '—', omzet };
  }, []);

  const donutData = useMemo(() => {
    return rows.map((r, i) => ({
      name: r.name,
      value: r.totalOmzet,
      color: DONUT_COLORS[i % DONUT_COLORS.length],
    }));
  }, [rows]);

  const stackedData = useMemo(() => {
    return rows.map((r) => {
      const per = r.storeIds === 'all'
        ? mockStores.map((s) => ({ storeId: s.id, storeName: s.name, qty: 0 }))
        : r.storeIds.map((sid) => mockStores.find((s) => s.id === sid)).filter(Boolean).map((s) => ({ storeId: s!.id, storeName: s!.name, qty: 0 }));
      // split totalOmzet across stores based on perStoreStock ratios
      const stockTotal = r.perStoreStock.reduce((a, x) => a + x.qty, 0) || 1;
      per.forEach((p) => {
        const fromStock = r.perStoreStock.find((s) => s.storeId === p.storeId);
        const ratio = fromStock ? fromStock.qty / stockTotal : 1 / per.length;
        p.qty = Math.round(r.totalOmzet * ratio);
      });
      return { name: r.name, total: r.totalOmzet, per };
    });
  }, [rows]);

  const setF = <K extends keyof KategoriFilters>(k: K, v: KategoriFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const reset = () => setFilters({ q: '', status: 'all', storeId: 'all' });

  const toggleExpand = (id: string) => setExpanded((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const toggleOne = (id: string) => setSelected((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const toggleAllRoots = () => setSelected((cur) => {
    if (rows.every((r) => cur.has(r.id))) return new Set();
    return new Set(rows.map((r) => r.id));
  });
  const clearSelection = () => setSelected(new Set());

  return {
    rows, visibleRows,
    filters, setF, reset,
    expanded, toggleExpand,
    selected, toggleOne, toggleAllRoots, clearSelection,
    summary, donutData, stackedData,
    storeColors: STORE_COLORS,
  };
};
