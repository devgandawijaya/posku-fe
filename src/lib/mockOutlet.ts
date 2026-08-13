import type { Outlet } from './outlet.types';

const NAMES = [
  'Toko Pusat', 'Cabang Utara', 'Cabang Selatan', 'Cabang Barat',
  'Cabang Timur', 'Outlet Mall', 'Outlet Plaza', 'Outlet Sudirman',
  'Outlet Kemang', 'Outlet Bintaro', 'Outlet Bekasi', 'Outlet Tangerang',
];

const MGRS = [
  'Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari',
  'Joko Pramono', 'Rina Wati', 'Andi Wijaya', 'Maya Sari',
  'Dian Pratama', 'Yusuf Hidayat', 'Lia Anggraeni', 'Hendra Gunawan',
];

const ADDR = [
  'Jl. Merdeka No. 1', 'Jl. Sudirman Kav. 12', 'Jl. Thamrin No. 45',
  'Jl. Kemang Raya No. 8', 'Jl. Senopati No. 22', 'Jl. Plaza Indonesia Lt. 2',
  'Jl. Bintaro Utama', 'Jl. Bekasi Cyber Park', 'Jl. Tangerang Selatan',
  'Jl. Mall Ambassador Lt. 3', 'Jl. Senayan No. 17', 'Jl. Kuningan City',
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
const rand = mulberry32(67);

const build = (): Outlet[] => {
  const list: Outlet[] = [];
  for (let i = 0; i < NAMES.length; i++) {
    const opened = new Date(Date.UTC(2024 + (i % 3), i % 12, 1 + (i % 27))).toISOString();
    const hasTrx = i % 6 !== 5;  // bikin 1-2 outlet aktif tapi tanpa trx
    const status: Outlet['status'] = i % 7 === 3 ? 'nonaktif' : 'aktif';
    const totalTrx = hasTrx && status === 'aktif' ? 80 + Math.floor(rand() * 600) : 0;
    const totalSales = totalTrx * (80_000 + Math.floor(rand() * 120_000));
    const last = hasTrx ? new Date(Date.UTC(2026, 6, 1 + (i % 28))).toISOString() : undefined;
    list.push({
      id: `OUT-${String(i + 1).padStart(4, '0')}`,
      companyId: 1,
      code: `OUT${String(100 + i).padStart(3, '0')}`,
      name: NAMES[i],
      address: ADDR[i % ADDR.length],
      phone: `021-${String(1000000 + i * 137).slice(0, 7)}`,
      managerName: MGRS[i % MGRS.length],
      status,
      openedAt: opened,
      totalSales,
      totalTransactions: totalTrx,
      lastTransactionAt: last,
      employees: 3 + Math.floor(rand() * 12),
    });
  }
  return list;
};

export const mockOutlets: Outlet[] = build();
