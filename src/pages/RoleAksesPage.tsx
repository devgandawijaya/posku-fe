import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Role & Akses Page
 */
const RoleAksesPage: React.FC = () => {
  const roles = [
    { id: 1, name: 'Admin', users: 2, permissions: 'Semua Akses', status: 'Aktif' },
    { id: 2, name: 'Manager', users: 5, permissions: 'Manajemen Penuh', status: 'Aktif' },
    { id: 3, name: 'Kasir', users: 10, permissions: 'Transaksi Saja', status: 'Aktif' },
    { id: 4, name: 'Gudang', users: 3, permissions: 'Stok Saja', status: 'Aktif' },
  ];

  return (
    <PageLayout 
      title="Role & Akses" 
      subtitle="Kelola role dan permissions user"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Role
        </button>
      }
    >
      <section className="summary-cards">
        <SummaryCard title="Total Role" value="4" percentage={0} icon="fa-user-shield" iconBg="bg-blue" />
        <SummaryCard title="Total User" value="20" percentage={0} icon="fa-users" iconBg="bg-green" />
        <SummaryCard title="Role Aktif" value="4" percentage={0} icon="fa-check-circle" iconBg="bg-green" />
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Role</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Role</th>
                <th className="text-right">Jumlah User</th>
                <th>Permissions</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.id}>
                  <td className="font-medium">{r.name}</td>
                  <td className="text-right">{r.users}</td>
                  <td>{r.permissions}</td>
                  <td className="text-center">
                    <span className={`badge ${r.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn-icon text-blue-600 mr-2"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon text-red-600"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageLayout>
  );
};

export default RoleAksesPage;
