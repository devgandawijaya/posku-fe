import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  kpi: { total: number; orders: number; avg: number; refund: number; voided: number; unsynced: number };
}

export const TransactionKpi: React.FC<Props> = ({ kpi }) => (
  <div className="tx-kpi">
    <div className="tx-kpi-card k-success">
      <div className="kpi-label">Total Penjualan</div>
      <div className="kpi-value">{formatIDR(kpi.total, { compact: true })}</div>
      <div className="kpi-sub">{kpi.orders} transaksi · avg {formatIDR(kpi.avg, { compact: true })}</div>
    </div>
    <div className="tx-kpi-card">
      <div className="kpi-label">Jumlah Order</div>
      <div className="kpi-value">{kpi.orders}</div>
      <div className="kpi-sub">Sesuai filter aktif</div>
    </div>
    <div className="tx-kpi-card k-info">
      <div className="kpi-label">Refund</div>
      <div className="kpi-value">{kpi.refund}</div>
      <div className="kpi-sub">Transaksi diretur</div>
    </div>
    <div className="tx-kpi-card k-danger">
      <div className="kpi-label">Void</div>
      <div className="kpi-value">{kpi.voided}</div>
      <div className="kpi-sub">Transaksi di-void</div>
    </div>
    <div className="tx-kpi-card k-warning">
      <div className="kpi-label">Belum Sync</div>
      <div className="kpi-value">{kpi.unsynced}</div>
      <div className="kpi-sub">Pending / gagal sinkron</div>
    </div>
  </div>
);

export default TransactionKpi;
