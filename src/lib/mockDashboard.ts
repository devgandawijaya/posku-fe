/** Mock data for dashboard — replace with real services later. */
import type {
  AlertItem, Shift, TenantStore,
  KpiProfit, PaymentMix, InventoryHealth, SaasSub,
} from './dashboard.types';

export const mockAlerts: AlertItem[] = [
  { id: 'a1', kind: 'shift',  severity: 'critical', title: 'Shift belum di-closing 4 jam', detail: 'Kasir belum submit closing kas',       store: 'Cabang Utara', age: '4 jam lalu' },
  { id: 'a2', kind: 'stock',  severity: 'critical', title: '12 SKU habis / menipis',      detail: 'Stok Kopi Arabika ≤ 5',                store: 'Toko Pusat',   age: '12 menit lalu' },
  { id: 'a3', kind: 'device', severity: 'warning',  title: '1 perangkat offline',         detail: 'Tablet kasir #07 tidak heartbeat',     store: 'Cabang Barat', age: '21 menit lalu' },
  { id: 'a4', kind: 'sync',   severity: 'warning',  title: 'Sinkronisasi tertunda',       detail: '32 transaksi antrian offline',         store: 'Cabang Selatan', age: '6 menit lalu' },
  { id: 'a5', kind: 'stock',  severity: 'info',     title: 'Restok otomatis berjalan',    detail: 'PO ke Supplier A dibuat',              store: 'Semua Toko',   age: '1 jam lalu' },
  { id: 'a6', kind: 'shift',  severity: 'info',     title: 'Closing shift terdistribusi', detail: '9 shift selesai hari ini',             store: 'Semua Toko',   age: 'baru saja' },
];

export const mockShifts: Shift[] = [
  { id: 'S-1041', store: 'Toko Pusat',    cashier: 'Ahmad Rizal',     openedAt: '2026-08-04T07:30:00Z', closedAt: null,                 openingCash: 500000,  cashIn: 4_120_000, cashOut: 250_000, expected: 4_370_000, actual: null,    status: 'open'    },
  { id: 'S-1042', store: 'Cabang Utara',  cashier: 'Siti Nurhaliza', openedAt: '2026-08-04T08:00:00Z', closedAt: null,                 openingCash: 300000,  cashIn: 1_840_000, cashOut: 80_000,  expected: 2_060_000, actual: null,    status: 'overdue' },
  { id: 'S-1043', store: 'Cabang Selatan',cashier: 'Budi Santoso',   openedAt: '2026-08-04T08:15:00Z', closedAt: null,                 openingCash: 300000,  cashIn: 2_100_000, cashOut: 150_000, expected: 2_250_000, actual: null,    status: 'closing' },
  { id: 'S-1040', store: 'Cabang Barat',  cashier: 'Dewi Lestari',   openedAt: '2026-08-04T07:00:00Z', closedAt: '2026-08-04T15:00:00Z', openingCash: 300000,  cashIn: 1_540_000, cashOut: 70_000,  expected: 1_770_000, actual: 1_770_000, status: 'closed'  },
];

export const mockTenants: TenantStore[] = [
  { id: 't1', tenant: 'Kopi Nusantara',  name: 'Toko Pusat',     city: 'Jakarta',  status: 'online',   devices: 6, openShifts: 1, revenueToday: 8_420_000, health: 98 },
  { id: 't2', tenant: 'Kopi Nusantara',  name: 'Cabang Utara',   city: 'Bandung',  status: 'degraded', devices: 4, openShifts: 1, revenueToday: 3_180_000, health: 74 },
  { id: 't3', tenant: 'Kopi Nusantara',  name: 'Cabang Selatan', city: 'Surabaya', status: 'online',   devices: 4, openShifts: 1, revenueToday: 4_950_000, health: 92 },
  { id: 't4', tenant: 'Kopi Nusantara',  name: 'Cabang Barat',   city: 'Medan',    status: 'offline',  devices: 3, openShifts: 0, revenueToday: 1_220_000, health: 38 },
  { id: 't5', tenant: 'Teh Hijau Co',    name: 'Outlet Tebet',   city: 'Jakarta',  status: 'online',   devices: 2, openShifts: 1, revenueToday: 1_870_000, health: 95 },
];

export const mockKpiProfit: KpiProfit = {
  gross: 19_640_000,
  cogs:  9_820_000,
  opex:  3_400_000,
  net:    6_420_000,
  margin: 32.7,
  delta:  12.4,
};

export const mockPayments: PaymentMix[] = [
  { method: 'cash',   amount: 6_120_000, count: 184 },
  { method: 'qris',   amount: 5_840_000, count: 152 },
  { method: 'ewallet',amount: 3_260_000, count:  98 },
  { method: 'debit',  amount: 2_980_000, count:  41 },
  { method: 'credit', amount: 1_440_000, count:  18 },
];

export const mockInventory: InventoryHealth = {
  totalSku: 312,
  lowStock:  18,
  outOfStock: 4,
  stockValue: 142_500_000,
  turnoverDays: 6.2,
};

export const mockSaas: SaasSub = {
  plan: 'Enterprise',
  tenants: 24,
  stores: 187,
  mrr: 89_400_000,
  arr: 1_072_800_000,
  churn: 2.1,
  renewals: 6,
  trialExpiring: 3,
};
