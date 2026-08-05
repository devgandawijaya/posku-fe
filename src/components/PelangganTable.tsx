import React from 'react';
import type { Customer } from '../lib/pelanggan.types';
import { formatIDR, formatNumber, formatDate } from '../lib/format';

interface Props {
  rows: Customer[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  selected: Set<string>;
  onToggleOne: (id: string) => void;
  onToggleAll: () => void;
  onDetail: (c: Customer) => void;
  onEdit: (c: Customer) => void;
  onDelete: (c: Customer) => void;
  storeName: (id: string) => string;
}

const TIER_LABEL: Record<Customer['tier'], string> = {
  bronze: 'Bronze', silver: 'Silver', gold: 'Gold', vip: 'VIP',
};

const initials = (name: string) => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

const PelangganTable: React.FC<Props> = (p) => {
  const allSelected = p.rows.length > 0 && p.rows.every((r) => p.selected.has(r.id));
  const someSelected = p.rows.some((r) => p.selected.has(r.id));
  return (
    <>
      <div className="table-container" style={{ borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-check">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => { if (el) el.indeterminate = !allSelected && someSelected; }}
                  onChange={p.onToggleAll}
                  aria-label="Pilih semua"
                />
              </th>
              <th>Nama &amp; Kode</th>
              <th>Kontak</th>
              <th className="text-center">Tier</th>
              <th>Toko Favorit</th>
              <th className="text-right">Transaksi</th>
              <th className="text-right">Total Belanja</th>
              <th className="text-right">Saldo Poin</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {p.rows.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                  <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada pelanggan sesuai filter.
                </td>
              </tr>
            ) : p.rows.map((c) => (
              <tr key={c.id}>
                <td className="col-check">
                  <input
                    type="checkbox"
                    checked={p.selected.has(c.id)}
                    onChange={() => p.onToggleOne(c.id)}
                    aria-label={`Pilih ${c.name}`}
                  />
                </td>
                <td>
                  <div className="pl-cust-cell">
                    <span className={`pl-avatar ${c.tier}`}>{initials(c.name)}</span>
                    <div className="pl-cust-info">
                      <div className="name">{c.name}</div>
                      <div className="code">{c.memberCode} · {formatDate(c.joinedAt)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="pl-contact">
                    <div><i className="fas fa-phone" style={{ width: 12, marginRight: 4 }}></i>{c.phone}</div>
                    <div className="email"><i className="fas fa-envelope" style={{ width: 12, marginRight: 4 }}></i>{c.email}</div>
                  </div>
                </td>
                <td className="text-center">
                  <span className={`tier-badge ${c.tier}`}>
                    {c.tier === 'vip' && <i className="fas fa-crown"></i>}
                    {TIER_LABEL[c.tier]}
                  </span>
                </td>
                <td>
                  <span className="pl-fav">
                    <i className="fas fa-store" style={{ fontSize: 9 }}></i>
                    {p.storeName(c.favoriteStoreId)}
                  </span>
                  {c.registeredStoreIds.length > 1 && (
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                      +{c.registeredStoreIds.length - 1} terdaftar
                    </div>
                  )}
                </td>
                <td className="text-right">{formatNumber(c.totalTransactions)}</td>
                <td className="text-right font-medium">{formatIDR(c.totalSpent, { compact: true })}</td>
                <td className="text-right">
                  <span className="pl-points">
                    <i className="fas fa-star"></i>{formatNumber(c.pointsBalance)}
                  </span>
                </td>
                <td className="text-center">
                  <div className="ms-actions">
                    <button className="btn-icon" onClick={() => p.onDetail(c)} aria-label="Detail" title="Detail Profil"><i className="fas fa-id-card"></i></button>
                    <button className="btn-icon" onClick={() => p.onEdit(c)} aria-label="Edit" title="Edit"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon" aria-label="Hapus" title="Hapus" onClick={() => { if (confirm(`Hapus ${c.name}?`)) p.onDelete(c); }}>
                      <i className="fas fa-trash"></i>
                    </button>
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
};

export default PelangganTable;
