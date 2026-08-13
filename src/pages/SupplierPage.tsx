import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import SupplierHeader from '../components/SupplierHeader';
import SupplierKpi from '../components/SupplierKpi';
import SupplierCharts from '../components/SupplierCharts';
import SupplierTable from '../components/SupplierTable';
import { SupplierFormModal, AssignStoreModal } from '../components/SupplierModals';
import { useSupplier } from '../lib/useSupplier';
import type { Supplier } from '../lib/supplier.types';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const SupplierPage: React.FC = () => {
  const s = useSupplier();
  const storeName = (id: string) => s.stores.find((x) => x.id === id)?.name ?? id;
  const scopedName = s.storeId !== 'all' ? storeName(s.storeId) : undefined;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [assignFor, setAssignFor] = useState<Supplier | null>(null);

  const openAdd = () => { if (!s.can(s.role, 'create')) return; setEditing(null); setFormOpen(true); };
  const openEdit = (row: Supplier) => { setEditing(row); setFormOpen(true); };

  return (
    <PageLayout title="Supplier" subtitle="Master supplier multi-cabang, multi-tenant (SaaS)">
      <SupplierHeader
        storeId={s.storeId}
        onStore={s.setBranch}
        status={s.status}
        onStatus={s.setStatusFilter}
        q={s.q}
        onQ={s.setSearch}
        onAdd={openAdd}
        onExport={() => noop('Export Supplier CSV')}
        stores={s.stores}
        role={s.role}
        canCreate={s.can(s.role, 'create')}
        scopedStoreName={scopedName}
      />

      <SupplierKpi kpi={s.kpi} />
      <SupplierCharts trend={s.purchaseTrend} byCategory={s.byCategory} />

      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Supplier</h2>
          <span className="badge badge-info">
            Tenant company_id aktif · {s.items.length} total
          </span>
        </div>
        <SupplierTable
          rows={s.slice}
          page={s.page}
          totalPages={s.totalPages}
          pageSize={s.pageSize}
          onPage={s.setPage}
          onEdit={openEdit}
          onDelete={(r) => s.deleteSupplier(r.id)}
          onAssign={(r) => setAssignFor(r)}
          onToggle={(r) => s.toggleStatus(r.id)}
          storeName={storeName}
          canEdit={s.can(s.role, 'edit')}
          canDelete={s.can(s.role, 'delete')}
          canAssign={s.can(s.role, 'assign')}
          canToggle={s.can(s.role, 'toggle')}
        />
      </section>

      <SupplierFormModal
        open={formOpen}
        initial={editing}
        stores={s.stores}
        onClose={() => setFormOpen(false)}
        onSubmit={(data) => {
          if (editing) {
            s.updateSupplier(editing.id, data);
          } else {
            s.addSupplier(data);
          }
          setFormOpen(false);
        }}
      />

      <AssignStoreModal
        open={assignFor !== null}
        supplier={assignFor}
        stores={s.stores}
        onClose={() => setAssignFor(null)}
        onSubmit={(ids) => {
          if (assignFor) s.assignStores(assignFor.id, ids);
          setAssignFor(null);
        }}
      />
    </PageLayout>
  );
};

export default SupplierPage;
