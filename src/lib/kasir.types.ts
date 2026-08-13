/** Kasir POS domain types. */

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  icon?: string;
  promo?: { label: string; pct?: number; amount?: number } | null;
  status?: 'active' | 'low' | 'out';
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  discountPct: number; // per-item discount 0-100
  note?: string;
}

export type PaymentMethod = 'cash' | 'qris' | 'debit' | 'credit' | 'ewallet';

export interface Voucher {
  code: string;
  label: string;
  type: 'percent' | 'amount';
  value: number;
  minSpend?: number;
}

export interface HoldOrder {
  id: string;
  customer: string;
  cashier: string;
  itemCount: number;
  total: number;
  savedAt: string;
}

export interface ShiftInfo {
  id: string;
  store: string;
  cashier: string;
  openedAt: string;
  invoiceNo: string;
}
