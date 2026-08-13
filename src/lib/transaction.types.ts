/** Transaction history domain types. */

export type TStatus = 'lunas' | 'pending' | 'refund' | 'void';
export type TPayment = 'cash' | 'qris' | 'debit' | 'credit' | 'ewallet';
export type TSync = 'synced' | 'pending' | 'failed';

export interface TLineItem {
  sku: string;
  name: string;
  qty: number;
  price: number;
  discountPct?: number;
}

export interface TRefund {
  id: string;
  amount: number;
  reason: string;
  by: string;
  at: string;
}

export interface TAuditEntry {
  id: string;
  ts: string;
  actor: string;
  action: string;
  kind: 'info' | 'warning' | 'danger' | 'success';
  detail?: string;
}

export interface Transaction {
  id: string;
  invoiceNo: string;
  date: string;          // ISO
  store: string;
  storeId: string;
  shift: string;
  cashier: string;
  customer: string;
  items: TLineItem[];
  subtotal: number;
  discount: number;
  voucher: number;
  tax: number;
  total: number;
  payment: TPayment;
  status: TStatus;
  sync: TSync;
  flags: Array<'refund' | 'void' | 'manual-discount' | 'unsynced'>;
  refund?: TRefund;
  audit: TAuditEntry[];
  manualDiscount: boolean;
}

export interface TransactionFilters {
  dateFrom: string;
  dateTo: string;
  storeId: string;
  shift: string;
  cashier: string;
  payment: string;
  status: string;
  q: string;
}

export type SortKey = 'date' | 'invoiceNo' | 'total' | 'customer' | 'status';
export type SortDir = 'asc' | 'desc';
