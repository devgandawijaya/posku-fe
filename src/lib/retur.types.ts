/** Retur & Refund domain types. */

export type RStatus = 'pending' | 'approved' | 'rejected' | 'processing' | 'completed';
export type RReason = 'damaged' | 'wrong-item' | 'not-as-described' | 'expired' | 'changed-mind' | 'other';
export type RStockFate = 'restock' | 'qc' | 'damaged' | 'supplier';

export interface RItem {
  sku: string;
  name: string;
  qty: number;
  price: number;
  fate: RStockFate;
}

export interface RApprovalStep {
  role: 'Kasir' | 'Supervisor' | 'Manager';
  name: string;
  status: 'done' | 'current' | 'pending' | 'rejected';
  ts?: string;
  note?: string;
}

export interface Return {
  id: string;
  date: string;          // ISO
  store: string;
  storeId: string;
  shift: string;
  cashier: string;
  customer: string;
  originInvoice: string;
  originPayment: 'cash' | 'qris' | 'debit' | 'credit' | 'ewallet';
  items: RItem[];
  total: number;
  reason: RReason;
  reasonNote?: string;
  status: RStatus;
  approval: RApprovalStep[];
  qcNote?: string;
  restockAt?: string;
}

export interface ReturnFilters {
  dateFrom: string;
  dateTo: string;
  storeId: string;
  shift: string;
  cashier: string;
  status: string;
  reason: string;
  q: string;
}
