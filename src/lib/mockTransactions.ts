import type { Transaction, TPayment, TStatus, TSync } from './transaction.types';

const STORES = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];
const SHIFTS = ['S-1041', 'S-1042', 'S-1040'];
const CASHIERS = ['Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari'];
const CUSTOMERS = ['Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari', 'Joko Pramono', 'Rina Wati', '—'];
const PAYMENTS: TPayment[] = ['cash', 'qris', 'debit', 'credit', 'ewallet'];
const STATUSES: TStatus[] = ['lunas', 'lunas', 'lunas', 'lunas', 'pending', 'refund', 'void'];
const SYNCS: TSync[] = ['synced', 'synced', 'synced', 'synced', 'pending', 'failed'];

const pick = <T>(arr: T[], i: number) => arr[i % arr.length];

// Deterministic pseudo-random for stable mock data.
const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const PRODUCTS = [
  { sku: 'SKU00001', name: 'Kopi Luwak Original', price: 45000 },
  { sku: 'SKU00002', name: 'Kopi Robusta 250g',   price: 35000 },
  { sku: 'SKU00003', name: 'Kopi Arabika 250g',   price: 40000 },
  { sku: 'SKU00004', name: 'Teh Hijau Celup',     price: 25000 },
  { sku: 'SKU00005', name: 'Kopi Susu Botol',     price: 30000 },
  { sku: 'SKU00006', name: 'Teh Melati',          price: 22000 },
  { sku: 'SKU00007', name: 'Nasi Goreng Spesial', price: 35000 },
  { sku: 'SKU00008', name: 'Roti Bakar Coklat',   price: 18000 },
  { sku: 'SKU00009', name: 'Buku Tulis A5',       price: 12000 },
  { sku: 'SKU00010', name: 'Pulpen Standard',     price:  5000 },
];

const seed = mulberry32(20260804);
const items = (n: number, i: number) => {
  const list = Array.from({ length: n }, (_, k) => {
    const p = pick(PRODUCTS, i + k);
    const qty = 1 + Math.floor(seed() * 3);
    return { sku: p.sku, name: p.name, qty, price: p.price };
  });
  return list;
};

const buildAudit = (
  trx: Pick<Transaction, 'cashier' | 'store' | 'status' | 'flags' | 'id' | 'date'>,
): Transaction['audit'] => {
  const base: Transaction['audit'] = [
    { id: `${trx.id}-a1`, ts: trx.date, actor: trx.cashier, action: 'Buat transaksi', kind: 'info' },
  ];
  if (trx.flags.includes('manual-discount')) {
    base.push({ id: `${trx.id}-a2`, ts: trx.date, actor: trx.cashier, action: 'Diskon manual diterapkan', kind: 'warning' });
  }
  if (trx.status === 'refund' && trx.flags.includes('refund')) {
    base.push({ id: `${trx.id}-a3`, ts: trx.date, actor: 'Manager', action: 'Refund disetujui', kind: 'info' });
  }
  if (trx.status === 'void') {
    base.push({ id: `${trx.id}-a4`, ts: trx.date, actor: 'Supervisor', action: 'Transaksi di-void', kind: 'danger' });
  }
  return base;
};

const build = (): Transaction[] => {
  const list: Transaction[] = [];
  for (let i = 0; i < 42; i++) {
    const date = new Date(Date.UTC(2026, 6, 28 + (i % 8), 7 + (i % 12), (i * 7) % 60)).toISOString();
    const store   = pick(STORES, i);
    const shift   = pick(SHIFTS, i);
    const cashier = pick(CASHIERS, i);
    const customer= pick(CUSTOMERS, i);
    const payment = pick(PAYMENTS, i + 1);
    const status  = pick(STATUSES, i + 2);
    const sync    = pick(SYNCS, i + 3);

    const list2 = items(1 + (i % 4), i);
    const subtotal = list2.reduce((a, x) => a + x.price * x.qty, 0);
    const manualDiscount = i % 9 === 0;
    const discount = manualDiscount ? Math.round(subtotal * 0.1) : 0;
    const voucher  = i % 13 === 0 ? 10_000 : 0;
    const taxBase  = Math.max(0, subtotal - discount - voucher);
    const tax      = Math.round(taxBase * 0.11);
    const total    = taxBase + tax;
    const flags: Transaction['flags'] = [];
    if (manualDiscount) flags.push('manual-discount');
    if (status === 'refund') flags.push('refund');
    if (status === 'void')   flags.push('void');
    if (sync === 'pending' || sync === 'failed') flags.push('unsynced');

    const trx: Transaction = {
      id: `TRX-${String(2000 + i).padStart(5, '0')}`,
      invoiceNo: `INV-${String(2040 + i).padStart(5, '0')}`,
      date,
      store: store.name,
      storeId: store.id,
      shift,
      cashier,
      customer,
      items: list2,
      subtotal,
      discount,
      voucher,
      tax,
      total,
      payment,
      status,
      sync,
      flags,
      manualDiscount,
      refund: status === 'refund'
        ? { id: `RF-${i}`, amount: Math.round(total * 0.5), reason: 'Barang rusak', by: 'Manager', at: date }
        : undefined,
      audit: [],
    };
    trx.audit = buildAudit(trx);
    list.push(trx);
  }
  return list;
};

export const mockTransactions: Transaction[] = build();
export const mockStores = STORES;
export const mockCashiers = CASHIERS;
export const mockShifts = SHIFTS;
