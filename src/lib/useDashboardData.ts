/** Single source of derived dashboard state — recomputes when filters change. */
import { useMemo, useState } from 'react';
import type { DashboardFilters, AlertItem, Shift, TenantStore, PaymentMix, KpiProfit, InventoryHealth, SaasSub } from './dashboard.types';
import { mockAlerts, mockShifts, mockTenants, mockKpiProfit, mockPayments, mockInventory, mockSaas } from './mockDashboard';

export interface DashboardSnapshot {
  filters: DashboardFilters;
  setFilters: React.Dispatch<React.SetStateAction<DashboardFilters>>;
  alerts: AlertItem[];
  shifts: Shift[];
  tenants: TenantStore[];
  profit: KpiProfit;
  payments: PaymentMix[];
  inventory: InventoryHealth;
  saas: SaasSub;
  totals: { revenue: number; orders: number; avgTicket: number; cashFloat: number };
}

export const useDashboardData = (): DashboardSnapshot => {
  const [filters, setFilters] = useState<DashboardFilters>({
    tenantId: 'all',
    storeId:  'all',
    cashier:  'all',
    shift:    'all',
    payment:  'all',
    range:    'today',
  });

  const snapshot = useMemo(() => {
    const tenants = mockTenants.filter((t) => filters.tenantId === 'all' || t.tenant.toLowerCase().replace(/\s+/g, '-') === filters.tenantId);
    const stores = mockTenants.filter((s) => filters.storeId === 'all' || s.id === filters.storeId);

    const shifts = mockShifts.filter((s) => {
      if (filters.storeId !== 'all' && s.store !== stores[0]?.name) return false;
      if (filters.cashier !== 'all' && s.cashier !== filters.cashier) return false;
      if (filters.shift !== 'all' && s.id !== filters.shift) return false;
      return true;
    });

    const alerts = mockAlerts.filter((a) => {
      if (filters.storeId !== 'all' && a.store !== stores[0]?.name && a.store !== 'Semua Toko') return false;
      return true;
    });

    const revenue = stores.reduce((a, s) => a + s.revenueToday, 0) || 19_640_000;
    const orders  = Math.round(revenue / 48_500);
    const avgTicket = orders ? revenue / orders : 0;
    const cashFloat = shifts.reduce((a, s) => a + s.cashIn, 0);

    return {
      filters, setFilters,
      alerts, shifts,
      tenants: stores.length ? stores : tenants,
      profit:  mockKpiProfit,
      payments: mockPayments.filter((p) => filters.payment === 'all' || p.method === filters.payment),
      inventory: mockInventory,
      saas:      mockSaas,
      totals:    { revenue, orders, avgTicket, cashFloat },
    };
  }, [filters]);

  return snapshot;
};
