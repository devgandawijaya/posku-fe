import React from 'react';
import type { Supplier } from '../lib/supplier.types';
import { formatIDR, formatNumber, formatDate } from '../lib/format';

interface Props {
  rows: Supplier[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  onEdit: (s: Supplier) => void;
  onDelete: (s: Supplier) => void;
  onAssign: (s: Supplier) => void;
  onToggle: (s: Supplier) => void;
  storeName: (id: string) => string;
  canEdit: boolean;
  canDelete: boolean;
  canAssign: boolean;
  canToggle: boolean;
}

const SupplierTable: React.FC<Props> = (p) => (
  <>
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Nama &amp; Kode</th>
            <th>Kontak</th>
            <th>Kategori</th>
            <th>Toko</th>
            <th className="text-right">Produk</th>
            <th className="text-right">Pembelian</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada supplier sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((s) => (
            <tr key={s.id}>
              <td>
                <div className="sp-name">
                  <span className="sp-avatar"><i className="fas fa-truck"></i></span>
                  <div>
                    <div className="name">{s.name}</div>
                    <div className="code">{s.code} · {formatDate(s.createdAt)}</div>
                  </div>
                </div>
              </td>
              <td>
                <div className="sp-contact">
                  <div><i className="fas fa-user" style={{ width: 12, marginRight: 4 }}></i>{s.contactPerson}</div>
                  <div className="email"><i className="fas fa-phone" style={{ width: 12, marginRight: 4 }}></i>{s.phone}</div>
                </div>
              </td>
              <td>
                <span className="sp-cat-chip"><i className="fas fa-tag"></i>{s.category}</span>
              </td>
              <td>
                {s.assignedStoreIds.length === 0 ? (
                  <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>— belum ada —</span>
                ) : (
                  <div className="sp-stores">
                    {s.assignedStoreIds.slice(0, 2).map((id) => (
                      <span className="sp-store-chip" key={id}>
                        <i className="fas fa-store" style={{ fontSize: 9 }}></i>{p.storeName(id)}
                      </span>
                    ))}
                    {s.assignedStoreIds.length > 2 && (
                      <span className="sp-store-more">+{s.assignedStoreIds.length - 2}</span>
                    )}
                  </div>
                )}
              </td>
              <td className="text-right">{formatNumber(s.totalProducts)}</td>
              <td className="text-right font-medium">{formatIDR(s.totalPurchases, { compact: true })}</td>
              <td className="text-center">
                <span className={`sp-status ${s.status}`}>
                  <i className={`fas ${s.status === 'aktif' ? 'fa-check' : 'fa-pause'}`}></i>{s.status}
                </span>
              </td>
              <td className="text-center">
                <div className="ms-actions">
                  <button
                    className="btn-icon"
                    onClick={() => p.onAssign(s)}
                    disabled={!p.canAssign}
                    title={p.canAssign ? 'Assign Toko' : 'Tidak diizinkan'}
                    aria-label="Assign Toko"
                  ><i className="fas fa-store"></i></button>
                  <button
                    className="btn-icon"
                    onClick={() => p.onToggle(s)}
                    disabled={!p.canToggle}
                    title={p.canToggle ? (s.status === 'aktif' ? 'Nonaktifkan' : 'Aktifkan') : 'Tidak diizinkan'}
                    aria-label="Toggle status"
                  >
                    <i className={`fas ${s.status === 'aktif' ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i>
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => p.onEdit(s)}
                    disabled={!p.canEdit}
                    title={p.canEdit ? 'Edit' : 'Tidak diizinkan'}
                    aria-label="Edit"
                  ><i className="fas fa-edit"></i></button>
                  <button
                    className="btn-icon danger"
                    onClick={() => { if (p.canDelete && confirm(`Hapus ${s.name}?`)) p.onDelete(s); }}
                    disabled={!p.canDelete}
                    title={p.canDelete ? 'Hapus' : 'Tidak diizinkan'}
                    aria-label="Hapus"
                  ><i className="fas fa-trash"></i></button>
                </div>
              </td>
            </tr>
          ))}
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

export default SupplierTable;
