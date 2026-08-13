import React from 'react';
import type { Return, RStatus, RStockFate } from '../lib/retur.types';
import { formatIDR, formatDate } from '../lib/format';

interface Props {
  rows: Return[];
  onOpen: (r: Return) => void;
}

const STATUS_BADGE: Record<RStatus, string> = {
  pending: 'badge-warning',
  approved: 'badge-info',
  processing: 'badge-info',
  completed: 'badge-success',
  rejected: 'badge-danger',
};

const FATE_PILL: Record<RStockFate, { cls: string; icon: string; label: string }> = {
  restock:  { cls: 'restock',  icon: 'fa-box',           label: 'Stok' },
  qc:       { cls: 'qc',       icon: 'fa-magnifying-glass', label: 'QC' },
  damaged:  { cls: 'damaged',  icon: 'fa-triangle-exclamation', label: 'Rusak' },
  supplier: { cls: 'supplier', icon: 'fa-truck',         label: 'Supplier' },
};

export const ReturnTable: React.FC<Props> = ({ rows, onOpen }) => (
  <div className="table-container">
    <table className="data-table">
      <thead>
        <tr>
          <th>ID Retur</th>
          <th>Tanggal</th>
          <th>Store / Shift / Kasir</th>
          <th>Invoice Asal</th>
          <th>Customer</th>
          <th className="text-right">Nominal</th>
          <th className="text-center">Status</th>
          <th className="text-center">Stok</th>
          <th className="text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
              <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada retur sesuai filter.
            </td>
          </tr>
        ) : rows.map((r) => (
          <tr key={r.id}>
            <td className="font-medium">{r.id}</td>
            <td>
              <div>{formatDate(r.date)}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(r.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
            </td>
            <td>
              <div className="font-medium">{r.store}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.shift} · {r.cashier}</div>
            </td>
            <td>
              <div className="font-medium">{r.originInvoice}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{r.originPayment}</div>
            </td>
            <td>{r.customer}</td>
            <td className="text-right font-medium">{formatIDR(r.total)}</td>
            <td className="text-center">
              <span className={`badge ${STATUS_BADGE[r.status]}`}>{r.status}</span>
            </td>
            <td className="text-center">
              <div style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
                {Array.from(new Set(r.items.map((i) => i.fate))).map((f) => (
                  <span key={f} className={`stock-pill ${FATE_PILL[f].cls}`}>
                    <i className={`fas ${FATE_PILL[f].icon}`}></i>{FATE_PILL[f].label}
                  </span>
                ))}
              </div>
            </td>
            <td className="text-center">
              <div className="row-actions">
                <button className="btn-icon" onClick={() => onOpen(r)} aria-label="Detail" title="Detail">
                  <i className="fas fa-eye"></i>
                </button>
                <button className="btn-icon" aria-label="Setujui" title="Setujui" disabled={r.status !== 'pending'}>
                  <i className="fas fa-check"></i>
                </button>
                <button className="btn-icon" aria-label="Tolak" title="Tolak" disabled={r.status !== 'pending'}>
                  <i className="fas fa-xmark"></i>
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ReturnTable;
