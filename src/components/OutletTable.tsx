import React from 'react';
import type { Outlet } from '../lib/outlet.types';
import { formatIDR, formatNumber, formatDate } from '../lib/format';

interface Props {
  rows: Outlet[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  onEdit: (o: Outlet) => void;
  onDelete: (o: Outlet) => void;
  onToggle: (o: Outlet) => void;
  canEdit: boolean;
  canDelete: boolean;
  canToggle: boolean;
}

const OutletTable: React.FC<Props> = (p) => (
  <>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Nama &amp; Kode</th>
            <th>Alamat</th>
            <th>Manager</th>
            <th className="text-center">Buka Sejak</th>
            <th className="text-center">Karyawan</th>
            <th className="text-right">Transaksi</th>
            <th className="text-right">Penjualan</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada outlet sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((o) => {
            const trxState: 'with' | 'without' = o.totalTransactions > 0 ? 'with' : 'without';
            return (
              <tr key={o.id}>
                <td>
                  <div className="ot-name">
                    <span className="ot-avatar"><i className="fas fa-store"></i></span>
                    <div>
                      <div className="name">{o.name}</div>
                      <div className="code">{o.code} · <i className="fas fa-phone" style={{ fontSize: 9, marginRight: 2 }}></i>{o.phone}</div>
                    </div>
                  </div>
                </td>
                <td><div className="ot-addr">{o.address}</div></td>
                <td>
                  <div className="ot-mgr">
                    <span className="ot-mgr-avatar">{o.managerName.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()}</span>
                    <span>{o.managerName}</span>
                  </div>
                </td>
                <td className="text-center"><span className="ot-date">{formatDate(o.openedAt)}</span></td>
                <td className="text-center"><span className="ot-badge-soft"><i className="fas fa-users"></i>{formatNumber(o.employees)}</span></td>
                <td className="text-right">
                  <div className="ot-trx">
                    <strong>{formatNumber(o.totalTransactions)}</strong>
                    {o.lastTransactionAt && <small>{formatDate(o.lastTransactionAt)}</small>}
                  </div>
                </td>
                <td className="text-right font-medium">{formatIDR(o.totalSales, { compact: true })}</td>
                <td className="text-center">
                  <div className="ot-status-cell">
                    <span className={`sp-status ${o.status}`}>
                      <i className={`fas ${o.status === 'aktif' ? 'fa-check' : 'fa-pause'}`}></i>{o.status}
                    </span>
                    {o.status === 'aktif' && (
                      <span className={`ot-trx-tag ${trxState}`} title={trxState === 'with' ? 'Aktif transaksi' : 'Idle, belum ada transaksi'}>
                        <i className={`fas ${trxState === 'with' ? 'fa-cash-register' : 'fa-circle-exclamation'}`}></i>
                        {trxState === 'with' ? 'dgn trx' : 'no trx'}
                      </span>
                    )}
                  </div>
                </td>
                <td className="text-center">
                  <div className="ms-actions">
                    <button className="btn-icon" onClick={() => p.onToggle(o)} disabled={!p.canToggle} title={p.canToggle ? 'Toggle status' : 'Tidak diizinkan'} aria-label="Toggle status">
                      <i className={`fas ${o.status === 'aktif' ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i>
                    </button>
                    <button className="btn-icon" onClick={() => p.onEdit(o)} disabled={!p.canEdit} title={p.canEdit ? 'Edit' : 'Tidak diizinkan'} aria-label="Edit">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="btn-icon danger" disabled={!p.canDelete} title={p.canDelete ? 'Hapus' : 'Tidak diizinkan'} aria-label="Hapus"
                      onClick={() => { if (p.canDelete && confirm(`Hapus ${o.name}?`)) p.onDelete(o); }}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    <div className="tx-pager">
      <span>Halaman <strong>{p.page}</strong> dari <strong>{p.totalPages}</strong> · {p.rows.length === 0 ? 0 : ((p.page - 1) * p.pageSize) + 1}-{Math.min(p.page * p.pageSize, p.rows.length)} dari {p.rows.length}</span>
      <div className="right">
        <button type="button" className="pg-btn" disabled={p.page <= 1} onClick={() => p.onPage(p.page - 1)} aria-label="Sebelumnya"><i className="fas fa-chevron-left"></i></button>
        <button type="button" className="pg-btn" disabled={p.page >= p.totalPages} onClick={() => p.onPage(p.page + 1)} aria-label="Berikutnya"><i className="fas fa-chevron-right"></i></button>
      </div>
    </div>
  </>
);

export default OutletTable;
