import type { Category, StoreOption } from './kategori.types';

export const mockStores: StoreOption[] = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const rand = mulberry32(42);

const perStore = (total: number, storeIds: string[]) =>
  storeIds.map((sid) => {
    const s = mockStores.find((x) => x.id === sid);
    const qty = Math.floor(total / storeIds.length);
    return { storeId: sid, storeName: s?.name ?? sid, qty };
  });

const fix = (arr: { storeId: string; storeName: string; qty: number }[], total: number) => {
  const sum = arr.reduce((a, x) => a + x.qty, 0);
  if (sum !== total && arr.length) arr[0].qty += total - sum;
  return arr;
};

const build = (): Category[] => {
  const list: Category[] = [];
  const roots: Array<Omit<Category, 'perStoreStock' | 'id' | 'parentId'>> = [
    { code: 'KT-KOPI',   name: 'Kopi',     icon: 'fa-mug-hot',         storeIds: 'all', totalOmzet: 42_500_000, status: 'active' },
    { code: 'KT-TEH',    name: 'Teh',      icon: 'fa-leaf',            storeIds: 'all', totalOmzet: 18_300_000, status: 'active' },
    { code: 'KT-MINUM',  name: 'Minuman',  icon: 'fa-glass-water',     storeIds: ['t1', 't2', 't3'], totalOmzet: 23_700_000, status: 'active' },
    { code: 'KT-MAKAN',  name: 'Makanan',  icon: 'fa-bowl-rice',       storeIds: ['t1', 't2'], totalOmzet: 15_400_000, status: 'active' },
    { code: 'KT-SNACK',  name: 'Snack',    icon: 'fa-cookie-bite',     storeIds: ['t2', 't3', 't4'], totalOmzet: 9_800_000, status: 'inactive' },
    { code: 'KT-ATK',    name: 'ATK',      icon: 'fa-pen',             storeIds: ['t1'], totalOmzet: 4_200_000, status: 'active' },
  ];

  const subs = ['Premium', 'Sachet', 'Spesial', 'Original', 'Varian'];

  roots.forEach((r, i) => {
    const total = Math.floor(rand() * 800) + 80;
    const ids = r.storeIds === 'all' ? mockStores.map((s) => s.id) : r.storeIds;
    const stock = fix(perStore(total, ids), total);
    const id = `K-${String(i + 1).padStart(3, '0')}`;
    list.push({
      id, code: r.code, name: r.name, icon: r.icon,
      parentId: null, storeIds: r.storeIds,
      perStoreStock: stock, totalOmzet: r.totalOmzet, status: r.status,
    });

    const subCount = (i % 2 === 0) ? 2 : (i === 4 ? 0 : 1);
    for (let k = 0; k < subCount; k++) {
      const subTotal = Math.floor(rand() * 200) + 20;
      const subIds = (r.storeIds === 'all' ? mockStores.map((s) => s.id) : r.storeIds).slice(0, Math.max(1, ids.length - (k % 2)));
      const subStock = fix(perStore(subTotal, subIds), subTotal);
      const subId = `${id}-${k + 1}`;
      list.push({
        id: subId,
        code: `${r.code}-${String(k + 1).padStart(2, '0')}`,
        name: `${r.name} ${subs[(i + k) % subs.length]}`,
        icon: r.icon,
        parentId: id,
        storeIds: subIds,
        perStoreStock: subStock,
        totalOmzet: Math.round(r.totalOmzet * (0.15 + rand() * 0.25)),
        status: k === subCount - 1 && r.status === 'inactive' ? 'inactive' : 'active',
      });
    }
  });
  return list;
};

export const mockCategories: Category[] = build();
