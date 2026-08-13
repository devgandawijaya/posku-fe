import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import OutletHeader from '../components/OutletHeader';
import OutletKpi from '../components/OutletKpi';
import OutletCharts from '../components/OutletCharts';
import OutletTable from '../components/OutletTable';
import OutletFormModal from '../components/OutletFormModal';
import { useOutlet } from '../lib/useOutlet';
import type { Outlet } from '../lib/outlet.types';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const OutletPage: React.FC = () => {
  const o = useOutlet();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Outlet | null>(null);

  const openAdd = () => { if (!o.can(o.role, 'create')) return; setEditing(null); setFormOpen(true); };
  const openEdit = (row: Outlet) => { setEditing(row); setFormOpen(true); };

  return (
    <PageLayout title="Outlet" subtitle="Manajemen cabang / outlet per perusahaan (multi-tenant SaaS)">
      <OutletHeader
        status={o.status}
        onStatus={o.setStatusFilter}
        trxFilter={o.trxFilter}
        onTrx={o.setTrxType}
        q={o.q}
        onQ={o.setSearch}
        onAdd={openAdd}
        onExport={() => noop('Export Outlet CSV')}
        role={o.role}
        canCreate={o.can(o.role, 'create')}
        canExport={o.can(o.role, 'export')}
      />

      <OutletKpi kpi={o.kpi} />
      <OutletCharts
        salesByOutlet={o.salesByOutlet}
        trxByOutlet={o.trxByOutlet}
        salesTrend={o.salesTrend}
        statusDist={o.statusDist}
        trxDist={o.trxDist}
        newOutletTrend={o.newOutletTrend}
      />

      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Outlet</h2>
          <span className="badge badge-info">Tenant company_id aktif · {o.items.length} total</span>
        </div>
        <OutletTable
          rows={o.slice}
          page={o.page}
          totalPages={o.totalPages}
          pageSize={o.pageSize}
          onPage={o.setPage}
          onEdit={openEdit}
          onDelete={(r) => o.deleteOutlet(r.id)}
          onToggle={(r) => o.toggleStatus(r.id)}
          canEdit={o.can(o.role, 'edit')}
          canDelete={o.can(o.role, 'delete')}
          canToggle={o.can(o.role, 'toggle')}
        />
      </section>

      <OutletFormModal
        open={formOpen}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={(data) => {
          if (editing) o.updateOutlet(editing.id, data);
          else o.addOutlet(data);
          setFormOpen(false);
        }}
      />
    </PageLayout>
  );
};

export default OutletPage;
