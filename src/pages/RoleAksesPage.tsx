import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import RAHeader from '../components/RAHeader';
import RAKpi from '../components/RAKpi';
import RACharts from '../components/RACharts';
import { RoleTable, UserTable, AuditTable } from '../components/RATables';
import { RoleFilterBar, UserFilterBar } from '../components/RAFilterBars';
import RAPermissionEditor from '../components/RAPermissionEditor';
import { RoleFormModal, AssignRoleModal, AssignStoreModal } from '../components/RAModals';
import { useRoleAccess } from '../lib/useRoleAccess';
import type { Role, User } from '../lib/role-access.types';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const RoleAksesPage: React.FC = () => {
  const ra = useRoleAccess();
  const storeName = (id: string) => ra.stores.find((s) => s.id === id)?.name ?? id;

  // UI state
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Role | null>(null);
  const [permFor, setPermFor] = useState<Role | null>(null);
  const [assignRoleFor, setAssignRoleFor] = useState<User | null>(null);
  const [assignStoreFor, setAssignStoreFor] = useState<User | null>(null);

  const openAdd = () => { if (!ra.can(ra.role, 'create')) return; setEditing(null); setFormOpen(true); };
  const openEdit = (row: Role) => { setEditing(row); setFormOpen(true); };

  // Treat "__none" filter selection as a real value passed to backend-style hook.
  const userFilterRoleValue = ra.uRole === '__none' ? '' : ra.uRole;

  return (
    <PageLayout title="Role & Akses" subtitle="Manajemen role, permission, dan akses user per tenant SaaS">
      <RAHeader
        tab={ra.tab}
        onTab={ra.setTab}
        role={ra.role}
        onCloneRole={() => { if (ra.rSlice[0]) ra.cloneRole(ra.rSlice[0].id); else noop('Pilih role dulu'); }}
        onAddRole={openAdd}
        onExport={() => noop('Export Role Access')}
        canCreate={ra.can(ra.role, 'create')}
        canExport={ra.can(ra.role, 'export')}
        totalRole={ra.filteredRoles.length}
        totalUser={ra.filteredUsers.length}
        totalAudit={ra.auditFiltered.length}
      />

      <RAKpi kpi={ra.kpi} />
      <RACharts
        userByRole={ra.userByRole}
        userByStore={ra.userByStore}
        permDist={ra.permDist}
        roleStatusDist={ra.roleStatusDist}
      />

      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">
            {ra.tab === 'role' ? 'Daftar Role' : ra.tab === 'user' ? 'Daftar User' : 'Audit Log'}
          </h2>
          <span className="badge badge-info">Tenant company_id aktif</span>
        </div>

        {ra.tab === 'role' && (
          <>
            <RoleFilterBar
              q={ra.rQ} onQ={ra.setRQ}
              status={ra.rStatus} onStatus={ra.setRStatus}
              scope={ra.rScope} onScope={ra.setRScope}
              store={ra.rStore} onStore={ra.setRStore}
              stores={ra.stores}
            />
            <RoleTable
              rows={ra.rSlice}
              page={ra.rPage}
              totalPages={ra.rTotalPages}
              pageSize={ra.rPageSize}
              onPage={ra.setRPage}
              onEdit={openEdit}
              onDelete={(r) => ra.deleteRole(r.id)}
              onClone={(r) => ra.cloneRole(r.id)}
              onToggle={(r) => ra.toggleRole(r.id)}
              onPerm={(r) => setPermFor(r)}
              canEdit={ra.can(ra.role, 'edit')}
              canDelete={ra.can(ra.role, 'delete')}
              canCreate={ra.can(ra.role, 'create')}
            />
          </>
        )}

        {ra.tab === 'user' && (
          <>
            <UserFilterBar
              q={ra.uQ} onQ={ra.setUQ}
              role={ra.uRole} onRole={ra.setURole}
              store={ra.uStore} onStore={ra.setUStore}
              status={ra.uStatus} onStatus={ra.setUStatus}
              roles={ra.roles}
              stores={ra.stores}
            />
            <UserTable
              rows={ra.uSlice}
              page={ra.uPage}
              totalPages={ra.uTotalPages}
              pageSize={ra.uPageSize}
              onPage={ra.setUPage}
              roles={ra.roles}
              onAssignRole={(u) => setAssignRoleFor(u)}
              onAssignStore={(u) => setAssignStoreFor(u)}
              onToggle={(u) => ra.toggleUserStatus(u.id)}
              storeName={storeName}
              canAssign={ra.can(ra.role, 'assign')}
              canToggle={ra.can(ra.role, 'toggle')}
            />
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
              <i className="fas fa-circle-info"></i> Filter role "Tanpa role" = <code>__none</code>, dipetakan ke user.roleId kosong.
              {userFilterRoleValue === '' && ra.uRole === '__none' && ' · menampilkan user orphan.'}
            </p>
          </>
        )}

        {ra.tab === 'audit' && (
          <AuditTable rows={ra.auditFiltered} q={ra.aQ} onQ={ra.setAQ} />
        )}
      </section>

      <RoleFormModal
        open={formOpen}
        initial={editing}
        stores={ra.stores}
        onClose={() => setFormOpen(false)}
        onSubmit={(data) => {
          if (editing) ra.updateRole(editing.id, data);
          else ra.addRole(data);
          setFormOpen(false);
        }}
      />

      {permFor && (
        <RAPermissionEditor
          role={permFor}
          onClose={() => setPermFor(null)}
          onChange={(m, a, v) => ra.setPermission(permFor.id, m, a, v)}
          readOnly={!ra.can(ra.role, 'edit')}
        />
      )}

      <AssignRoleModal
        open={assignRoleFor !== null}
        user={assignRoleFor ? { id: assignRoleFor.id, name: assignRoleFor.name, roleId: assignRoleFor.roleId } : null}
        roles={ra.roles}
        onClose={() => setAssignRoleFor(null)}
        onSubmit={(rid) => { if (assignRoleFor) ra.assignUserRole(assignRoleFor.id, rid); setAssignRoleFor(null); }}
      />

      <AssignStoreModal
        open={assignStoreFor !== null}
        user={assignStoreFor ? { id: assignStoreFor.id, name: assignStoreFor.name, storeIds: assignStoreFor.storeIds } : null}
        stores={ra.stores}
        onClose={() => setAssignStoreFor(null)}
        onSubmit={(ids) => { if (assignStoreFor) ra.assignUserStores(assignStoreFor.id, ids); setAssignStoreFor(null); }}
      />
    </PageLayout>
  );
};

export default RoleAksesPage;
