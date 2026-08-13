/** Category domain types. */

export interface Category {
  id: string;
  code: string;
  name: string;
  icon: string;
  parentId: string | null;          // null = root, else sub-category
  storeIds: string[] | 'all';       // scope: which stores carry this category
  perStoreStock: Array<{ storeId: string; storeName: string; qty: number }>;
  totalOmzet: number;
  status: 'active' | 'inactive';
}

export interface KategoriFilters {
  q: string;
  status: string;
  storeId: string;
}

export interface StoreOption {
  id: string;
  name: string;
}
