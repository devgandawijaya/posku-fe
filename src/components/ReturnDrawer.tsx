import React from 'react';
import type { Return, RApprovalStep, RStockFate } from '../lib/retur.types';
import { formatIDR, formatDate, classNames } from '../lib/format';

interface Props {
  open: boolean;
  onClose: () => void;
  ret: Return | null;
  onApprove: (r: Return) => void;
  onReject:  (r: Return) => void;
}

const STATUS_BADGE: Record<Return['status'], string> = {
  pending: 'badge-warning',
  approved: 'badge-info',
  processing: 'badge-info',
  completed: 'badge-success',
  rejected: 'badge-danger',
};

const FATE_LABEL: Record<RStockFate, string> = {
  restock: 'Kembali ke Stok',
  qc: 'QC / Inspeksi',
  damaged: 'Rusak',
  supplier: 'Retur ke Supplier',
};

const ApprovalStep: React.FC<{ step: RApprovalStep }> = ({ step }) => (
  <div className={classNames('approval-step', step.status)}>
    <div className="role">{step.role}</div>
    <div><strong>{step.name}</strong> · {step.note ?? (step.status === 'current' ? 'Sedang diproses' : step.status === 'pending' ? 'Menunggu' : '—')}</div>
    <div className="ts">{step.ts ? `${formatDate(step.ts)} · ${new Date(step.ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}` : '—'}</div>
  </div>
);

export const ReturnDrawer: React.FC<Props> = ({ open, onClose, ret, onApprove, onReject }) => {
  return (
    <>
      <div className={classNames('tx-drawer-backdrop', open && 'open')} onClick={onClose}></div>
      <aside className={classNames('tx-drawer', open && 'open')} aria-label="Detail retur">
        {!ret ? (
          <div style={{ padding: 24, color: 'var(--text-muted)', textAlign: 'center' }}>Pilih retur untuk melihat detail.</div>
        ) : (
          <>
            <div className="tx-drawer-head">
              <div>
                <div className="id">{ret.id}</div>
                <div className="meta">{formatDate(ret.date)} · {new Date(ret.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  <span className={`badge ${STATUS_BADGE[ret.status]}`}>{ret.status}</span>
                  <span className="badge badge-info" style={{ textTransform: 'capitalize' }}>{ret.reason.replace('-', ' ')}</span>
                </div>
              </div>
              <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup"><i className="fas fa-xmark"></i></button>
            </div>

            <div className="tx-drawer-body">
              <section>
                <h4 className="tx-section-title">Transaksi Asal</h4>
                <div className="rt-meta-grid">
                  <div><div>Invoice</div><div>{ret.originInvoice}</div></div>
                  <div><div>Metode</div><div style={{ textTransform: 'capitalize' }}>{ret.originPayment}</div></div>
                  <div><div>Customer</div><div>{ret.customer}</div></div>
                  <div><div>Nominal</div><div>{formatIDR(ret.total)}</div></div>
                </div>
              </section>

              <section>
                <h4 className="tx-section-title">Info Pengajuan</h4>
                <div className="rt-meta-grid">
                  <div><div>Store</div><div>{ret.store}</div></div>
                  <div><div>Shift</div><div>{ret.shift}</div></div>
                  <div><div>Kasir</div><div>{ret.cashier}</div></div>
                  <div><div>Qty</div><div>{ret.items.reduce((a, x) => a + x.qty, 0)} unit</div></div>
                </div>
                {ret.reasonNote && (
                  <div className="alert alert-info" style={{ marginTop: 8, marginBottom: 0 }}>
                    <i className="fas fa-comment"></i> {ret.reasonNote}
                  </div>
                )}
              </section>

              <section>
                <h4 className="tx-section-title">Item & Integrasi Stok</h4>
                <div>
                  {ret.items.map((it) => (
                    <div className="tx-line-item" key={it.sku}>
                      <div>
                        <div className="name">{it.name}</div>
                        <div className="meta">{it.sku} · {it.qty} × {formatIDR(it.price)}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className={`stock-pill ${it.fate}`} style={{ marginBottom: 4 }}>
                          <i className={`fas ${it.fate === 'restock' ? 'fa-box' : it.fate === 'qc' ? 'fa-magnifying-glass' : it.fate === 'damaged' ? 'fa-triangle-exclamation' : 'fa-truck'}`}></i>
                          {FATE_LABEL[it.fate]}
                        </span>
                        <div className="amt" style={{ marginTop: 4 }}>{formatIDR(it.price * it.qty)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {ret.qcNote && (
                  <div className="alert alert-success" style={{ marginTop: 8, marginBottom: 0 }}>
                    <strong>Catatan QC:</strong> {ret.qcNote}
                  </div>
                )}
              </section>

              <section>
                <h4 className="tx-section-title">Workflow Approval</h4>
                <div className="approval-flow">
                  {ret.approval.map((s, i) => <ApprovalStep key={i} step={s} />)}
                </div>
              </section>
            </div>

            <div className="tx-drawer-foot">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => alert('Cetak bukti retur (mock)')}>
                <i className="fas fa-print"></i> Cetak Bukti
              </button>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
                onClick={() => onReject(ret)}
                disabled={ret.status !== 'pending'}
              >
                <i className="fas fa-xmark"></i> Tolak
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onApprove(ret)}
                disabled={ret.status !== 'pending'}
              >
                <i className="fas fa-check"></i> Setujui
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default ReturnDrawer;
