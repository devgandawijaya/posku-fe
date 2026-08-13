import type { Customer, Tier } from './pelanggan.types';

export const mockStores = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

const NAMES = [
  'Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari', 'Joko Pramono',
  'Rina Wati', 'Andi Wijaya', 'Maya Sari', 'Dian Pratama', 'Yusuf Hidayat',
  'Lia Anggraeni', 'Hendra Gunawan', 'Putri Maharani', 'Rizky Pratama', 'Nanda Putri',
  'Bayu Setiawan', 'Citra Lestari', 'Doni Saputra', 'Eka Wulandari', 'Fajar Nugroho',
  'Gita Pertiwi', 'Hadi Pranata', 'Indah Permata', 'Jaka Tirtayasa', 'Kartika Sari',
  'Lutfi Ramadan', 'Mira Handayani', 'Nanda Kusuma',
];

const DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'example.com'];

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const rand = mulberry32(31);

const tierFor = (spent: number): Tier => {
  if (spent >= 8_000_000) return 'vip';
  if (spent >= 4_000_000) return 'gold';
  if (spent >= 1_500_000) return 'silver';
  return 'bronze';
};

const build = (): Customer[] => {
  const list: Customer[] = [];
  for (let i = 0; i < NAMES.length; i++) {
    const name = NAMES[i];
    const trx = 2 + Math.floor(rand() * 35);
    const avg = 50_000 + Math.floor(rand() * 250_000);
    const spent = trx * avg;
    const tier = tierFor(spent);
    const regStores = mockStores.slice(0, 1 + (i % 4)).map((s) => s.id);
    const favStore = regStores[i % regStores.length];
    const joined = new Date(Date.UTC(2025 + (i % 2), (i % 12), 1 + (i % 27))).toISOString();
    const lastVisit = new Date(Date.UTC(2026, 6, 28 + (i % 8), 10 + (i % 12))).toISOString();
    list.push({
      id: `C-${String(i + 1).padStart(4, '0')}`,
      memberCode: `MBR${String(10000 + i).padStart(5, '0')}`,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '')}@${DOMAINS[i % DOMAINS.length]}`,
      phone: `081${String(20000000 + i * 137).slice(0, 8)}`,
      tier,
      registeredStoreIds: regStores,
      favoriteStoreId: favStore,
      totalTransactions: trx,
      totalSpent: spent,
      pointsBalance: Math.floor(spent / 10_000),
      joinedAt: joined,
      lastVisit,
    });
  }
  return list;
};

export const mockCustomers: Customer[] = build();
