/** Outlet domain types (multi-tenant SaaS). */

export type OutletStatus = 'aktif' | 'nonaktif';

export interface Outlet {
  id: string;
  companyId: number;            // tenant
  code: string;                 // OUT-0001
  name: string;
  address: string;
  phone: string;
  managerName: string;
  managerUserId?: string;       // link to employee (manager)
  status: OutletStatus;
  openedAt: string;             // ISO - tanggal buka
  totalSales: number;           // IDR
  totalTransactions: number;
  lastTransactionAt?: string;   // ISO
  employees: number;            // jumlah karyawan di outlet ini
  notes?: string;
}
