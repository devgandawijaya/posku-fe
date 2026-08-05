/** Laporan Keuangan hook. */
import { useMemo, useState } from 'react';
import type { Transaction } from './transaction.types';
import { mockTransactions, mockStores } from './mockTransactions';

export type LkRange = 'today' | '7d' | '30d' | 'mtd' | 'custom';

const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
const monthStart = () => { const d = new Date(); d.setDate(1); return d.toISOString().slice(0, 10); };

const rangeBounds = (r: LkRange) => {
  switch (r) {
    case 'today': return { from: today(), to: today() };
    case '7d':     return { from: daysAgo(6),  to: today() };
    case '30d':    return { from: daysAgo(29), to: today() };
    case 'mtd':    return { from: monthStart(), to: today() };
    case 'custom': return { from: daysAgo(6),   to: today() };
  }
};

export interface LaporanKeuanganFilters {
  storeId: string;
  range: LkRange;
  dateFrom: string;
  dateTo: string;
}


export const useLaporanKeuangan = () => {
  const [filters, setFilters] = useState<LaporanKeuanganFilters>({
    storeId: 'all', range: '7d',
    dateFrom: daysAgo(6), dateTo: today(),
  });

  const applyRange = (range: LkRange) => {
    const { from, to } = rangeBounds(range);
    setFilters((f) => ({ ...f, range, dateFrom: from, dateTo: to }));
  };

  // Filter transactions for the period
  const trx = useMemo(() => {
    return mockTransactions.filter((t) => {
      const d = t.date.slice(0, 10);
      if (filters.dateFrom && d < filters.dateFrom) return false;
      if (filters.dateTo && d > filters.dateTo) return false;
      if (filters.storeId !== 'all' && t.storeId !== filters.storeId) return false;
      if (t.status === 'void') return false;
      return true;
    });
  }, [filters]);

  // KPI
  const kpi = useMemo(() => {
    const pendapatan = trx.reduce((a, t) => a + t.total, 0);
    // Expense model: HPP 60% of revenue + opex 22% (gaji 12%, sewa 5%, marketing 5%)
    const hpp = Math.round(pendapatan * 0.60);
    const gaji   = Math.round(pendapatan * 0.12);
    const sewa   = Math.round(pendapatan * 0.05);
    const marketing = Math.round(pendapatan * 0.05);
    const opex = gaji + sewa + marketing;
    const pengeluaran = hpp + opex;
    const labaKotor = pendapatan - hpp;
    const labaBersih = labaKotor - opex;
    const margin = pendapatan ? (labaBersih / pendapatan) * 100 : 0;
    return { pendapatan, hpp, gaji, sewa, marketing, opex, pengeluaran, labaKotor, labaBersih, margin };
  }, [trx]);

  // Cash flow area: aggregate per day over period
  const cashFlow = useMemo(() => {
    const start = new Date(filters.dateFrom);
    const end = new Date(filters.dateTo);
    const days: Array<{ date: string; pendapatan: number; pengeluaran: number }> = [];
    const mapIn = new Map<string, number>();
    for (const t of trx) {
      const k = t.date.slice(0, 10);
      mapIn.set(k, (mapIn.get(k) ?? 0) + t.total);
    }
    const cur = new Date(start);
    while (cur <= end) {
      const k = cur.toISOString().slice(0, 10);
      const pendapatan = mapIn.get(k) ?? 0;
      const pengeluaran = Math.round(pendapatan * 0.82); // assume spend tracks revenue at 82%
      days.push({ date: k, pendapatan, pengeluaran });
      cur.setDate(cur.getDate() + 1);
    }
    return days;
  }, [trx, filters.dateFrom, filters.dateTo]);

  // Per-cabang breakdown (revenue + net)
  const byStore = useMemo(() => {
    const map = new Map<string, { name: string; pendapatan: number }>();
    for (const t of trx) {
      const cur = map.get(t.store) ?? { name: t.store, pendapatan: 0 };
      cur.pendapatan += t.total;
      map.set(t.store, cur);
    }
    return Array.from(map.values()).map((s) => {
      const hpp = Math.round(s.pendapatan * 0.60);
      const opex = Math.round(s.pendapatan * 0.22);
      return { name: s.name, pendapatan: s.pendapatan, labaBersih: s.pendapatan - hpp - opex };
    });
  }, [trx]);

  // Expense donut
  const expenseBreakdown = useMemo(() => {
    const data = [
      { name: 'HPP',         value: kpi.hpp,       color: '#F59E0B' },
      { name: 'Gaji',        value: kpi.gaji,      color: '#059669' },
      { name: 'Sewa',        value: kpi.sewa,      color: '#0D9488' },
      { name: 'Marketing',   value: kpi.marketing, color: '#6366F1' },
    ];
    const total = data.reduce((a, d) => a + d.value, 0) || 1;
    return data.map((d) => ({ ...d, pct: (d.value / total) * 100 }));
  }, [kpi]);

  // P&L rows with per-cabang breakdown
  const pl = useMemo(() => {
    type Row = { name: string; group: 'income' | 'cogs' | 'opex' | 'net'; amount: number; perStore: Array<{ store: string; amount: number }>; isTotal?: boolean };
    const perStoreTotals = byStore.map((s) => ({ store: s.name, amount: s.pendapatan }));
    const perStoreHpp = byStore.map((s) => ({ store: s.name, amount: Math.round(s.pendapatan * 0.60) }));
    const perStoreGaji = byStore.map((s) => ({ store: s.name, amount: Math.round(s.pendapatan * 0.12) }));
    const perStoreSewa = byStore.map((s) => ({ store: s.name, amount: Math.round(s.pendapatan * 0.05) }));
    const perStoreMkt  = byStore.map((s) => ({ store: s.name, amount: Math.round(s.pendapatan * 0.05) }));
    const perStoreNet = byStore.map((s) => ({ store: s.name, amount: s.labaBersih }));

    const base = kpi.pendapatan || 1;

    const rows: Row[] = [
      { name: 'Pendapatan Penjualan', group: 'income', amount: kpi.pendapatan, perStore: perStoreTotals },
      { name: 'Pendapatan Lainnya',   group: 'income', amount: Math.round(kpi.pendapatan * 0.04), perStore: perStoreTotals.map((s) => ({ store: s.store, amount: Math.round(s.amount * 0.04) })) },
    ];
    // COGS
    const hppRow: Row = { name: 'HPP (Harga Pokok Penjualan)', group: 'cogs', amount: kpi.hpp, perStore: perStoreHpp };
    // OpEx
    const opexRows: Row[] = [
      { name: 'Beban Gaji Karyawan',  group: 'opex', amount: kpi.gaji,      perStore: perStoreGaji },
      { name: 'Beban Sewa Outlet',     group: 'opex', amount: kpi.sewa,      perStore: perStoreSewa },
      { name: 'Beban Pemasaran',       group: 'opex', amount: kpi.marketing, perStore: perStoreMkt  },
    ];
    const grossRow: Row = { name: 'LABA KOTOR', group: 'cogs', amount: kpi.labaKotor, perStore: byStore.map((s) => ({ store: s.name, amount: s.pendapatan - Math.round(s.pendapatan * 0.60) })), isTotal: true };
    const opexTotalRow: Row = { name: 'Total Beban Operasional', group: 'opex', amount: kpi.opex, perStore: perStoreGaji.map((g, i) => ({ store: g.store, amount: g.amount + perStoreSewa[i].amount + perStoreMkt[i].amount })), isTotal: true };
    const netRow: Row = { name: 'LABA BERSIH', group: 'net', amount: kpi.labaBersih, perStore: perStoreNet, isTotal: true };

    return {
      income: rows,
      cogs: [hppRow, grossRow],
      opex: [...opexRows, opexTotalRow],
      net: [netRow],
      base,
    };
  }, [kpi, byStore]);

  const setF = <K extends keyof LaporanKeuanganFilters>(k: K, v: LaporanKeuanganFilters[K]) => {
    setFilters((f) => ({ ...f, [k]: v }));
  };
  const reset = () => setFilters({ storeId: 'all', range: '7d', dateFrom: daysAgo(6), dateTo: today() });

  return {
    filters, setF, applyRange, reset,
    kpi, cashFlow, byStore, expenseBreakdown, pl,
    stores: mockStores,
    trx,
  };
};

export type { Transaction };
