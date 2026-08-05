import React from 'react';
import type { RReason, RStatus, RStockFate } from '../lib/retur.types';
import { formatIDR } from '../lib/format';

const REASON_LABEL: Record<RReason, string> = {
  damaged: 'Barang Rusak',
  'wrong-item': 'Salah Kirim',
  'not-as-described': 'Tidak Sesuai',
  expired: 'Kedaluwarsa',
  'changed-mind': 'Berubah Pikiran',
  other: 'Lainnya',
};
const STATUS_LABEL: Record<RStatus, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  processing: 'Processing',
  completed: 'Completed',
};
const FATE_LABEL: Record<RStockFate, string> = {
  restock: 'Kembali ke Stok',
  qc: 'QC / Inspeksi',
  damaged: 'Rusak',
  supplier: 'Retur ke Supplier',
};

const Bar: React.FC<{ pct: number; tone?: string }> = ({ pct, tone }) => (
  <div className="rt-bar-track">
    <div className={`rt-bar-fill ${tone ?? ''}`} style={{ width: `${Math.max(2, pct)}%` }}></div>
  </div>
);

interface ChartsProps {
  byReason: Array<[RReason, number]>;
  byStatus: Array<[RStatus, number]>;
  byStockFate: Array<[RStockFate, { qty: number; nominal: number }]>;
}

export const ReturnCharts: React.FC<ChartsProps> = ({ byReason, byStatus, byStockFate }) => {
  const reasonMax = Math.max(1, ...byReason.map(([, v]) => v));
  const statusMax = Math.max(1, ...byStatus.map(([, v]) => v));
  const fateMax   = Math.max(1, ...byStockFate.map(([, v]) => v.qty));

  return (
    <div className="rt-charts">
      <div className="card">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <h3 className="section-title">Nominal per Alasan</h3>
          <span className="badge badge-info">{byReason.length} alasan</span>
        </div>
        <div className="rt-bars">
          {byReason.length === 0
            ? <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Tidak ada data.</div>
            : byReason.map(([k, v]) => (
              <div className="rt-bar-row" key={k}>
                <span className="label">{REASON_LABEL[k]}</span>
                <Bar pct={(v / reasonMax) * 100} tone="warn" />
                <span className="value">{formatIDR(v, { compact: true })}</span>
              </div>
            ))}
        </div>
      </div>

      <div className="card">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <h3 className="section-title">Distribusi Status</h3>
          <span className="badge badge-info">{byStatus.reduce((a, [, n]) => a + n, 0)} retur</span>
        </div>
        <div className="rt-bars">
          {byStatus.map(([k, v]) => (
            <div className="rt-bar-row" key={k}>
              <span className="label">{STATUS_LABEL[k]}</span>
              <Bar pct={(v / statusMax) * 100} tone={k === "completed" ? "" : k === "rejected" ? "danger" : k === "pending" ? "warn" : "info"} />
              <span className="value">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ gridColumn: "1 / -1" }}>
        <div className="section-header" style={{ marginBottom: 8 }}>
          <h3 className="section-title">Integrasi Stok - Nasib Barang</h3>
          <span className="badge badge-info">{byStockFate.reduce((a, [, v]) => a + v.qty, 0)} unit</span>
        </div>
        <div className="rt-bars">
          {byStockFate.map(([k, v]) => (
            <div className="rt-bar-row" key={k}>
              <span className="label">{FATE_LABEL[k]}</span>
              <Bar pct={(v.qty / fateMax) * 100} tone={k === "restock" ? "" : k === "damaged" ? "danger" : k === "supplier" ? "purple" : "info"} />
              <span className="value">{v.qty} - {formatIDR(v.nominal, { compact: true })}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReturnCharts;
