/** Pelanggan domain types. */

export type Tier = 'bronze' | 'silver' | 'gold' | 'vip';

export interface Customer {
  id: string;
  memberCode: string;
  name: string;
  email: string;
  phone: string;
  tier: Tier;
  registeredStoreIds: string[];        // where customer registered
  favoriteStoreId: string;             // most-visited
  totalTransactions: number;
  totalSpent: number;
  pointsBalance: number;
  joinedAt: string;                     // ISO
  lastVisit: string;                    // ISO
}

export interface PelangganFilters {
  storeId: string;
  q: string;
}
