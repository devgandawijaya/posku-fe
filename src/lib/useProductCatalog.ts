import { useMemo, useState } from 'react';
import type { ProductFilters } from './product.types';
import { mockProducts } from './mockProducts';

const PAGE_SIZE = 10;

export const useProductCatalog = () => {
  const [filters, setFilters] = useState<ProductFilters>({ q: '', category: 'all', status: 'all' });
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockProducts.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.status !== 'all' && p.status !== filters.status) return false;
      if (q && !(`${p.name} ${p.sku} ${p.barcode}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const setF = <K extends keyof ProductFilters>(k: K, v: ProductFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };
  const reset = () => { setFilters({ q: '', category: 'all', status: 'all' }); setPage(1); };

  return { products: mockProducts, filtered, slice, page: safePage, totalPages, pageSize: PAGE_SIZE,
           setPage, filters, setF, reset };
};
