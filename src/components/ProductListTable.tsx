import React from 'react';
import type { Product } from '../lib/product.types';
import { getStockByStore } from '../lib/mockProducts';
import { formatIDR, formatNumber, formatDate } from '../lib/format';

interface Props {
  rows: Product[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  selected: Set<string>;
  onToggleOne: (id: string) => void;
  onToggleAll: () => void;
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
  onTransfer: (p: Product) => void;
  onLog: (p: Product) => void;
}

export const ProductListTable: React.FC<Props> = (p) => {
  const allSelected = p.rows.length > 0 && p.rows.every((row) => p.selected.has(row.id));
  const someSelected = p.rows.some((row) => p.selected.has(row.id));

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
                  aria-label="Pilih semua di halaman"
                />
              </th>
              <th>SKU</th>
              <th>Nama Produk</th>
              <th>Kategori</th>
              <th className="text-right">Harga Jual</th>
              <th className="text-right">Total Stok</th>
              <th className="text-center">Status</th>
              <th className="text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {p.rows.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                  <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada produk sesuai filter.
                </td>
              </tr>
            ) : p.rows.map((pr) => {
              const stockByStore = getStockByStore(pr);
              const stockTone = pr.stock === 0 ? 'zero' : pr.stock < 10 ? 'low' : '';
              return (
                <tr key={pr.id}>
                  <td className="col-check">
                    <input
                      type="checkbox"
                      checked={p.selected.has(pr.id)}
                      onChange={() => p.onToggleOne(pr.id)}
                      aria-label={`Pilih ${pr.name}`}
                    />
                  </td>
                  <td>
                    <div className="font-medium" style={{ fontFamily: 'monospace', fontSize: 12 }}>{pr.sku}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{pr.barcode}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="pd-thumb"><i className={`fas ${pr.icon}`}></i></span>
                      <div>
                        <div className="font-medium">{pr.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(pr.createdAt)}</div>
                      </div>
                    </div>
                  </td>
                  <td>{pr.category}</td>
                  <td className="text-right font-medium">{formatIDR(pr.price)}</td>
                  <td className="text-right">
                    <div className="dp-stock-cell">
                      <span className={`total ${stockTone}`}>{formatNumber(pr.stock)} {pr.unit}</span>
                      <div className="per-store">
                        {stockByStore.map((s) => (
                          <span key={s.storeId}>{s.storeName.replace('Toko ', '').replace('Cabang ', 'C-')}: <strong>{s.qty}</strong></span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="text-center">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
                      <span className={`badge ${pr.status === 'active' ? 'badge-success' : ''}`} style={pr.status === 'inactive' ? { background: 'var(--bg-soft)', color: 'var(--text-muted)' } : {}}>
                        {pr.status === 'active' ? 'Aktif' : 'Nonaktif'}
                      </span>
                      {pr.stock === 0 && <span className="badge badge-danger">Habis</span>}
                      {pr.stock > 0 && pr.stock < 10 && <span className="badge badge-warning">Menipis</span>}
                    </div>
                  </td>
                  <td className="text-center">
                    <div className="dp-actions">
                      <button className="btn-icon" onClick={() => p.onEdit(pr)} aria-label="Edit" title="Edit"><i className="fas fa-edit"></i></button>
                      <button className="btn-icon" onClick={() => p.onTransfer(pr)} aria-label="Transfer Stok" title="Transfer Stok"><i className="fas fa-right-left"></i></button>
                      <button className="btn-icon" onClick={() => p.onLog(pr)} aria-label="Log Stok" title="Log Stok"><i className="fas fa-clock-rotate-left"></i></button>
                      <button className="btn-icon" aria-label="Hapus" title="Hapus" onClick={() => { if (confirm(`Hapus ${pr.name}?`)) p.onDelete(pr); }}>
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
};

export default ProductListTable;
