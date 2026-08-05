/** Product domain types. */

export type PStatus = 'active' | 'inactive';
export type PUnit = 'pcs' | 'kg' | 'pack' | 'box' | 'liter';

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  unit: PUnit;
  status: PStatus;
  hasImage: boolean;
  icon: string;
  createdAt: string;
}

export interface StockByStore {
  storeId: string;
  storeName: string;
  qty: number;
}

export interface StockMovement {
  date: string;
  store: string;
  delta: number;
  reason: 'masuk' | 'keluar' | 'adjust' | 'return' | 'sale';
  ref: string;
}

export interface PriceHistory {
  date: string;
  oldPrice: number;
  newPrice: number;
  by: string;
}

export interface SalesHistory {
  date: string;
  qty: number;
  revenue: number;
}

export interface ProductFilters {
  q: string;
  category: string;
  status: string;
}
