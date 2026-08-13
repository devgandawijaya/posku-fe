/** Filter + sort + paginate for transaction list. */
import { useMemo, useState } from 'react';
import type { TransactionFilters, SortKey, SortDir } from './transaction.types';
import { mockTransactions } from './mockTransactions';

const PAGE_SIZE = 10;

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

export const useTransactionList = () => {
  const [filters, setFilters] = useState<TransactionFilters>({
    dateFrom: daysAgo(7),
    dateTo: today(),
    storeId: 'all',
    shift: 'all',
    cashier: 'all',
    payment: 'all',
    status: 'all',
    q: '',
  });
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return mockTransactions.filter((t) => {
      const d = t.date.slice(0, 10);
      if (filters.dateFrom && d < filters.dateFrom) return false;
      if (filters.dateTo   && d > filters.dateTo)   return false;
      if (filters.storeId !== 'all' && t.storeId !== filters.storeId) return false;
      if (filters.shift   !== 'all' && t.shift   !== filters.shift)   return false;
      if (filters.cashier !== 'all' && t.cashier !== filters.cashier) return false;
      if (filters.payment !== 'all' && t.payment !== filters.payment) return false;
      if (filters.status  !== 'all' && t.status  !== filters.status)  return false;
      if (q && !(`${t.id} ${t.invoiceNo} ${t.customer}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [filters]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = a[sortKey] as string | number;
      const bv = b[sortKey] as string | number;
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const kpi = useMemo(() => {
    const total = filtered.reduce((a, t) => a + (t.status === 'void' ? 0 : t.total), 0);
    const orders = filtered.length;
    const avg = orders ? total / orders : 0;
    const refund = filtered.filter((t) => t.status === 'refund').length;
    const voided = filtered.filter((t) => t.status === 'void').length;
    const unsynced = filtered.filter((t) => t.sync !== 'synced').length;
    return { total, orders, avg, refund, voided, unsynced };
  }, [filtered]);

  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(k); setSortDir(k === 'date' || k === 'total' ? 'desc' : 'asc'); }
  };

  const reset = () => {
    setFilters({
      dateFrom: daysAgo(7), dateTo: today(),
      storeId: 'all', shift: 'all', cashier: 'all',
      payment: 'all', status: 'all', q: '',
    });
    setPage(1); setSortKey('date'); setSortDir('desc');
  };

  const setQ = (s: string) => { setFilters((f) => ({ ...f, q: s })); setPage(1); };
  const setF = <K extends keyof TransactionFilters>(k: K, v: TransactionFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v })); setPage(1);
  };

  return { filtered, sorted, slice, page: safePage, totalPages, pageSize: PAGE_SIZE, setPage,
           filters, setF, setQ, reset, sortKey, sortDir, toggleSort, kpi };
};
