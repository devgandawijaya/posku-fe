import React from 'react';
import type { Product } from '../lib/product.types';
import { getStockByStore } from '../lib/mockProducts';
import { formatNumber } from '../lib/format';

interface Props {
  rows: Product[];
  selected: Set<string>;
  onToggleOne: (id: string) => void;
  onToggleAll: () => void;
  onRestok: (p: Product) => void;
  onTransfer: (p: Product) => void;
  onLog: (p: Product) => void;
}

const STOCK_TONE = (n: number) => (n === 0 ? 'zero' : n < 10 ? 'low' : '');

const STATUS_BADGE = (n: number) => {
  if (n === 0) return { cls: 'badge-danger', label: 'Habis' };
  if (n < 10)  return { cls: 'badge-warning', label: 'Hampir Habis' };
  return { cls: 'badge-success', label: 'Normal' };
};

const ManageStokTable: React.FC<Props> = (p) => {
  const allSelected = p.rows.length > 0 && p.rows.every((r) => p.selected.has(r.id));
  const someSelected = p.rows.some((r) => p.selected.has(r.id));
  return (
    <div className="table-container">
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
            <th>SKU</th>
            <th>Nama Produk</th>
            <th>Lokasi Cabang</th>
            <th className="text-right">Stok Saat Ini</th>
            <th>Min / Max</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada stok sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((pr) => {
            const stockByStore = getStockByStore(pr);
            const status = STATUS_BADGE(pr.stock);
            // synthesised min/max (rule of thumb: 10% / 200% of stock)
            const min = Math.max(5, Math.round(pr.stock * 0.2));
            const max = Math.max(min + 10, Math.round(pr.stock * 1.8));
            const fillPct = Math.min(100, (pr.stock / max) * 100);
            const tone = STOCK_TONE(pr.stock);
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
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{pr.category} · {pr.unit}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {stockByStore.map((s) => (
                      <span key={s.storeId} className="kt-scope-pill">
                        <i className="fas fa-store" style={{ fontSize: 9 }}></i> {s.storeName.replace('Toko ', '').replace('Cabang ', 'C-')}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="text-right">
                  <div className="ms-stock-cell">
                    <span className={`total ${tone}`}>{formatNumber(pr.stock)} {pr.unit}</span>
                    <div className="per-store">
                      {stockByStore.map((s) => (
                        <span key={s.storeId}>{s.storeName.replace('Toko ', '').replace('Cabang ', 'C-')}: <strong>{s.qty}</strong></span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="text-center">
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{min} / {max}</div>
                  <div className="ms-range" aria-label={`Stok ${pr.stock} dari min ${min} max ${max}`}>
                    <span className={`fill ${tone}`} style={{ width: `${fillPct}%` }}></span>
                    <span className="marker" style={{ left: `${(min / max) * 100}%` }} title={`Min ${min}`}></span>
                  </div>
                </td>
                <td className="text-center">
                  <span className={`badge ${status.cls}`}>{status.label}</span>
                </td>
                <td className="text-center">
                  <div className="ms-actions">
                    <button className="btn-icon" onClick={() => p.onRestok(pr)} aria-label="Restok" title="Restok"><i className="fas fa-truck-ramp-box"></i></button>
                    <button className="btn-icon" onClick={() => p.onTransfer(pr)} aria-label="Transfer" title="Transfer Stok"><i className="fas fa-right-left"></i></button>
                    <button className="btn-icon" onClick={() => p.onLog(pr)} aria-label="History" title="History Log"><i className="fas fa-clock-rotate-left"></i></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ManageStokTable;
