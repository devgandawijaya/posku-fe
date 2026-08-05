import type {
  Product, StockByStore, StockMovement, PriceHistory, SalesHistory, PUnit,
} from './product.types';

const CATEGORIES = ['Kopi', 'Teh', 'Minuman', 'Makanan', 'Snack', 'ATK'];
const UNITS: PUnit[] = ['pcs', 'kg', 'pack', 'box', 'liter'];
const ICONS = ['fa-mug-hot', 'fa-leaf', 'fa-glass-water', 'fa-bowl-rice', 'fa-cookie-bite', 'fa-pen'];

const STORES = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

const pick = <T,>(arr: T[], i: number): T => arr[i % arr.length];
const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const rand = mulberry32(20260804);

const build = (): Product[] => {
  const list: Product[] = [];
  for (let i = 0; i < 48; i++) {
    const cat = pick(CATEGORIES, i);
    const baseName = ['Kopi', 'Teh', 'Soda', 'Nasi', 'Snack', 'Buku'][i % 6];
    const variant  = ['Luwak', 'Robusta', 'Arabika', 'Original', 'Spesial', 'Manis', 'Panas', 'Dingin', 'Premium', 'Sachet'][i % 10];
    const price = 5_000 + Math.floor(rand() * 80_000);
    list.push({
      id: `P-${String(1000 + i).padStart(5, '0')}`,
      sku: `SKU${String(10000 + i).padStart(5, '0')}`,
      barcode: `89910${String(1000000 + i).slice(-7)}`,
      name: `${baseName} ${variant} ${i + 1}`,
      category: cat,
      price,
      cost: Math.round(price * 0.55),
      stock: Math.floor(rand() * 90),
      unit: pick(UNITS, i),
      status: i % 9 === 0 ? 'inactive' : 'active',
      hasImage: i % 4 !== 0,
      icon: pick(ICONS, i),
      createdAt: new Date(Date.UTC(2026, 6, 1 + (i % 30))).toISOString(),
    });
  }
  return list;
};

export const mockProducts: Product[] = build();
export const mockCategories: string[] = ['Semua', ...CATEGORIES];
export const mockStores = STORES;

export const getStockByStore = (p: Product): StockByStore[] => {
  const total = p.stock;
  const base = Array.from({ length: STORES.length }, () => Math.floor(total / STORES.length));
  const remainder = total - base.reduce((a, n) => a + n, 0);
  if (remainder > 0) base[0] += remainder;
  return STORES.map((s, i) => ({ storeId: s.id, storeName: s.name, qty: base[i] }));
};

export const getStockMovements = (p: Product): StockMovement[] => {
  const reasons: StockMovement['reason'][] = ['masuk', 'keluar', 'sale', 'adjust', 'return'];
  const refs = ['PO-2041', 'INV-2038', 'ADJ-002', 'RET-2003', 'TRX-2010'];
  return Array.from({ length: 8 }, (_, k) => {
    const r = pick(reasons, p.id.length + k);
    return {
      date: new Date(Date.UTC(2026, 6, 28 + (k % 6), 9 + k, k * 5)).toISOString(),
      store: pick(STORES, k).name,
      delta: r === 'masuk' || r === 'return' ? 5 + (k * 3) % 15 : -(3 + (k * 2) % 10),
      reason: r,
      ref: pick(refs, k),
    };
  });
};

export const getPriceHistory = (p: Product): PriceHistory[] => {
  const dates = [
    new Date(Date.UTC(2026, 4, 1)).toISOString(),
    new Date(Date.UTC(2026, 5, 1)).toISOString(),
    new Date(Date.UTC(2026, 6, 1)).toISOString(),
  ];
  let cur = Math.round(p.price * 0.85);
  return dates.map((d, i) => {
    const next = i === 2 ? p.price : Math.round(cur * 1.08);
    const old = cur;
    cur = next;
    return { date: d, oldPrice: old, newPrice: next, by: 'Manager' };
  });
};

export const getSalesHistory = (p: Product): SalesHistory[] => {
  return Array.from({ length: 12 }, (_, i) => ({
    date: new Date(Date.UTC(2026, 6, 1 + i * 2)).toISOString(),
    qty: 5 + Math.floor(rand() * 18),
    revenue: 0,
  })).map((s) => ({ ...s, revenue: s.qty * p.price }));
};
