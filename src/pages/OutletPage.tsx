import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { SummaryCard } from '../components/SummaryCard';

/**
 * Outlet Page
 */
const OutletPage: React.FC = () => {
  const outlets = [
    { id: 1, name: 'Toko Pusat', address: 'Jl. Merdeka No. 1', phone: '021-123456', manager: 'Ahmad Rizal', status: 'Aktif' },
    { id: 2, name: 'Cabang Utara', address: 'Jl. Utara No. 10', phone: '021-234567', manager: 'Siti Nurhaliza', status: 'Aktif' },
    { id: 3, name: 'Cabang Selatan', address: 'Jl. Selatan No. 5', phone: '021-345678', manager: 'Budi Santoso', status: 'Nonaktif' },
  ];

  return (
    <PageLayout 
      title="Outlet" 
      subtitle="Kelola cabang/outlet"
      actions={
        <button className="btn btn-primary">
          <i className="fas fa-plus"></i> Tambah Outlet
        </button>
      }
    >
      <section className="summary-cards">
        <SummaryCard title="Total Outlet" value="3" percentage={0} icon="fa-store" iconBg="bg-blue" />
        <SummaryCard title="Outlet Aktif" value="2" percentage={0} icon="fa-check-circle" iconBg="bg-green" />
        <SummaryCard title="Outlet Nonaktif" value="1" percentage={0} icon="fa-times-circle" iconBg="bg-red" />
      </section>
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Outlet</h2>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Outlet</th>
                <th>Alamat</th>
                <th>Telepon</th>
                <th>Manager</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {outlets.map((o) => (
                <tr key={o.id}>
                  <td className="font-medium">{o.name}</td>
                  <td>{o.address}</td>
                  <td>{o.phone}</td>
                  <td>{o.manager}</td>
                  <td className="text-center">
                    <span className={`badge ${o.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                      {o.status}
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

export default OutletPage;
