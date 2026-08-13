/** Supplier domain types (multi-tenant SaaS). */

export type SupplierStatus = 'aktif' | 'nonaktif';

export interface Supplier {
  id: string;
  companyId: number;
  code: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address?: string;
  category: string;
  assignedStoreIds: string[];
  totalProducts: number;
  totalPurchases: number;
  status: SupplierStatus;
  createdAt: string;
  lastOrderAt?: string;
}

export interface SupplierFilters {
  storeId: string;
  status: 'all' | SupplierStatus;
  q: string;
}
