import React, { useCallback } from 'react';
import { PageLayout } from '../components/PageLayout';
import { DashboardFilters } from '../components/DashboardFilters';
import { ShiftPanel } from '../components/ShiftPanel';
import { AlertsCenter } from '../components/AlertsCenter';
import { TenantStoreMonitor } from '../components/TenantStoreMonitor';
import { KpiRow } from '../components/KpiRow';
import { PaymentMixList } from '../components/PaymentMixList';
import { useDashboardData } from '../lib/useDashboardData';
import { formatIDR, formatNumber } from '../lib/format';

const initialFilters = {
  tenantId: 'all', storeId: 'all', cashier: 'all', shift: 'all', payment: 'all', range: 'today' as const,
};

const DashboardPage: React.FC = () => {
  const { filters, setFilters, alerts, shifts, tenants, profit, payments, inventory, saas, totals } = useDashboardData();
  const reset = useCallback(() => setFilters(initialFilters), [setFilters]);

  return (
    <PageLayout
      title="Dashboard Operasional"
      subtitle="Shift · Cash · Multi-Tenant · KPI · Alert"
      actions={
        <>
          <span className="badge badge-success" style={{ alignSelf: 'center' }}>
            <i className="fas fa-circle" style={{ fontSize: 6, marginRight: 4 }}></i> Live
          </span>
          <button className="btn btn-secondary btn-sm">
            <i className="fas fa-file-export"></i> Export
          </button>
        </>
      }
    >
      <DashboardFilters filters={filters} onChange={setFilters} onReset={reset} />


      <KpiRow profit={profit} payments={payments} inventory={inventory} saas={saas} />
      <ShiftPanel shifts={shifts} totals={totals} />

      <TenantStoreMonitor stores={tenants} />

      <div className="charts-grid">
        <AlertsCenter alerts={alerts} />
        <PaymentMixList payments={payments} />
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="section-header" style={{ marginBottom: 4 }}>
          <h3 className="section-title">
            <i className="fas fa-receipt" style={{ marginRight: 6, color: 'var(--primary)' }}></i>
            Ringkasan Hari Ini
          </h3>
          <span className="text-muted" style={{ fontSize: 12 }}>{formatNumber(totals.orders)} transaksi</span>
        </div>
        <div className="cash-summary" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="cash-cell"><div className="lbl">Revenue</div><div className="val">{formatIDR(totals.revenue, { compact: true })}</div></div>
          <div className="cash-cell in"><div className="lbl">Avg Ticket</div><div className="val">{formatIDR(totals.avgTicket, { compact: true })}</div></div>
          <div className="cash-cell"><div className="lbl">Orders</div><div className="val">{formatNumber(totals.orders)}</div></div>
          <div className="cash-cell out"><div className="lbl">Shift Aktif</div><div className="val">{shifts.filter((s) => s.status !== 'closed').length}</div></div>
        </div>
      </div>
    </PageLayout>
  );
};

export default DashboardPage;
