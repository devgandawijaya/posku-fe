/** Shared dashboard domain types. */

export type Severity = 'critical' | 'warning' | 'info';
export type AlertKind = 'shift' | 'stock' | 'device' | 'sync';

export interface AlertItem {
  id: string;
  kind: AlertKind;
  severity: Severity;
  title: string;
  detail: string;
  store: string;
  age: string;
}

export interface Shift {
  id: string;
  store: string;
  cashier: string;
  openedAt: string;
  closedAt: string | null;
  openingCash: number;
  cashIn: number;
  cashOut: number;
  expected: number;
  actual: number | null;
  status: 'open' | 'closing' | 'closed' | 'overdue';
}

export interface TenantStore {
  id: string;
  tenant: string;
  name: string;
  city: string;
  status: 'online' | 'degraded' | 'offline';
  devices: number;
  openShifts: number;
  revenueToday: number;
  health: number; // 0-100
}

export interface KpiProfit {
  gross: number;
  cogs: number;
  opex: number;
  net: number;
  margin: number;
  delta: number;
}

export interface PaymentMix {
  method: 'cash' | 'qris' | 'debit' | 'credit' | 'ewallet';
  amount: number;
  count: number;
}

export interface InventoryHealth {
  totalSku: number;
  lowStock: number;
  outOfStock: number;
  stockValue: number;
  turnoverDays: number;
}

export interface SaasSub {
  plan: 'Starter' | 'Pro' | 'Enterprise';
  tenants: number;
  stores: number;
  mrr: number;
  arr: number;
  churn: number;
  renewals: number;
  trialExpiring: number;
}

export interface DashboardFilters {
  tenantId: string;
  storeId: string;
  cashier: string;
  shift: string;
  payment: string;
  range: 'today' | '7d' | '30d' | 'mtd' | 'custom';
}
