import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  summary: { total: number; nominal: number; pending: number; approved: number };
}

export const ReturnKpi: React.FC<Props> = ({ summary }) => (
  <div className="rt-kpi">
    <div className="rt-kpi-card">
      <div className="lbl">Jumlah Retur</div>
      <div className="val">{summary.total}</div>
      <div className="sub">Sesuai filter aktif</div>
    </div>
    <div className="rt-kpi-card k-success">
      <div className="lbl">Nominal Refund</div>
      <div className="val">{formatIDR(summary.nominal, { compact: true })}</div>
      <div className="sub">Akumulasi periode</div>
    </div>
    <div className="rt-kpi-card k-warn">
      <div className="lbl">Pending Approval</div>
      <div className="val">{summary.pending}</div>
      <div className="sub">Menunggu supervisor / manager</div>
    </div>
    <div className="rt-kpi-card k-danger">
      <div className="lbl">Disetujui</div>
      <div className="val">{summary.approved}</div>
      <div className="sub">Approved + processing</div>
    </div>
  </div>
);

export default ReturnKpi;
