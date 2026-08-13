import React from 'react';
import type { Product } from '../lib/product.types';
import { formatIDR, formatNumber, formatDate } from '../lib/format';

interface Props {
  rows: Product[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  onOpen: (p: Product) => void;
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

export const ProductTable: React.FC<Props> = (p) => (
  <>
    <div className="table-container" style={{ borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Produk</th>
            <th>SKU / Barcode</th>
            <th>Kategori</th>
            <th className="text-right">Harga</th>
            <th className="text-right">Stok</th>
            <th>Satuan</th>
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
          ) : p.rows.map((pr) => (
            <tr key={pr.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="pd-thumb"><i className={`fas ${pr.icon}`}></i></span>
                  <div>
                    <div className="font-medium">{pr.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(pr.createdAt)}</div>
                  </div>
                </div>
              </td>
              <td>
                <div className="font-medium">{pr.sku}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{pr.barcode}</div>
              </td>
              <td>{pr.category}</td>
              <td className="text-right font-medium">{formatIDR(pr.price)}</td>
              <td className="text-right">
                <span className={pr.stock === 0 ? 'pd-status-low' : pr.stock < 10 ? 'pd-status-low' : ''} style={{
                  display: 'inline-block', padding: '2px 8px', borderRadius: 6,
                  background: pr.stock < 10 ? 'var(--warning-soft)' : 'var(--bg-soft)',
                  color: pr.stock < 10 ? 'var(--warning)' : 'var(--text-primary)',
                  fontWeight: 600, fontSize: 12,
                }}>{formatNumber(pr.stock)}</span>
              </td>
              <td>{pr.unit}</td>
              <td className="text-center">
                <span className={`badge ${pr.status === 'active' ? 'badge-success' : 'pd-status-inactive'}`} style={pr.status === 'inactive' ? { background: 'var(--bg-soft)', color: 'var(--text-muted)' } : {}}>
                  {pr.status === 'active' ? 'Aktif' : 'Nonaktif'}
                </span>
              </td>
              <td className="text-center">
                <div className="row-actions">
                  <button className="btn-icon" onClick={() => p.onOpen(pr)} aria-label="Detail" title="Detail"><i className="fas fa-eye"></i></button>
                  <button className="btn-icon" onClick={() => p.onEdit(pr)} aria-label="Edit" title="Edit"><i className="fas fa-edit"></i></button>
                  <button className="btn-icon" aria-label="Hapus" title="Hapus" onClick={() => { if (confirm(`Hapus ${pr.name}?`)) p.onDelete(pr); }}>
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

export default ProductTable;
