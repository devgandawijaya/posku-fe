import type { Supplier } from './supplier.types';

export const mockStores = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

const CATEGORIES = ['Bahan Baku', 'Kemasan', 'Minuman', 'Snack', 'ATK', 'Lainnya'];

const NAMES = [
  'PT Kopi Nusantara', 'CV Teh Sejahtera', 'UD Minuman Fresh',
  'PT Gula Pasir Jaya', 'CV Plastikindo', 'PT Susu Murni',
  'UD Roti Hangat', 'CV Sabun Bersih', 'PT Bumbu Dapur',
  'CV Snack Mantap', 'ATK Jaya Mandiri', 'PT Kertas Abadi',
  'CV Es Kristal', 'PT Deterjen Bersih', 'UD Snack Tradisional',
  'CV Minuman Segar', 'PT Biskuit Enak', 'CV Kemasan Rapih',
];

const CONTACTS = [
  'Budi Santoso', 'Siti Nurhaliza', 'Joko Pramono', 'Dewi Lestari',
  'Andi Wijaya', 'Rina Wati', 'Hendra G', 'Putri M', 'Rizky P',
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
const rand = mulberry32(91);

const build = (): Supplier[] => {
  const list: Supplier[] = [];
  for (let i = 0; i < NAMES.length; i++) {
    const stores = mockStores
      .slice(0, 1 + (i % 4))
      .map((s) => s.id);
    const created = new Date(Date.UTC(2025 + (i % 2), (i % 12), 1 + (i % 27))).toISOString();
    const last = new Date(Date.UTC(2026, 6, 1 + (i % 25))).toISOString();
    list.push({
      id: `SUP-${String(i + 1).padStart(4, '0')}`,
      companyId: 1,
      code: `SUP${String(1000 + i)}`,
      name: NAMES[i],
      contactPerson: CONTACTS[i % CONTACTS.length],
      phone: `021-${String(1000000 + i * 73).slice(0, 7)}`,
      email: `sales@${NAMES[i].toLowerCase().replace(/[^a-z]/g, '')}.co.id`,
      address: `Jl. Industri No. ${i + 1}, Jakarta`,
      category: CATEGORIES[i % CATEGORIES.length],
      assignedStoreIds: stores,
      totalProducts: 2 + Math.floor(rand() * 20),
      totalPurchases: 5_000_000 + Math.floor(rand() * 95_000_000),
      status: i % 5 === 0 ? 'nonaktif' : 'aktif',
      createdAt: created,
      lastOrderAt: last,
    });
  }
  return list;
};

export const mockSuppliers: Supplier[] = build();
