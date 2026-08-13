import React from 'react';
import type { Transaction } from '../lib/transaction.types';
import { formatIDR, formatDate, classNames } from '../lib/format';

interface Props {
  open: boolean;
  onClose: () => void;
  trx: Transaction | null;
  onPrint:  (t: Transaction) => void;
  onRefund: (t: Transaction) => void;
  onVoid:   (t: Transaction) => void;
  onSend:   (t: Transaction) => void;
}

const STATUS_BADGE: Record<Transaction['status'], string> = {
  lunas: 'badge-success', pending: 'badge-warning', refund: 'badge-info', void: 'badge-danger',
};

export const TransactionDrawer: React.FC<Props> = ({ open, onClose, trx, onPrint, onRefund, onVoid, onSend }) => {
  return (
    <>
      <div className={classNames('tx-drawer-backdrop', open && 'open')} onClick={onClose}></div>
      <aside className={classNames('tx-drawer', open && 'open')} aria-label="Detail transaksi">
        {!trx ? (
          <div style={{ padding: 24, color: 'var(--text-muted)', textAlign: 'center' }}>Pilih transaksi untuk melihat detail.</div>
        ) : (
          <>
            <div className="tx-drawer-head">
              <div>
                <div className="id">{trx.invoiceNo}</div>
                <div className="meta">{formatDate(trx.date)} · {new Date(trx.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  <span className={`badge ${STATUS_BADGE[trx.status]}`}>{trx.status}</span>
                  <span className={`sync-tag ${trx.sync === 'synced' ? 'ok' : trx.sync === 'pending' ? 'pending' : 'failed'}`}>
                    <span className="dot"></span>{trx.sync}
                  </span>
                  {trx.flags.map((f) => <span key={f} className={`audit-flag ${f === 'refund' ? 'refund' : f === 'void' ? 'void' : 'discount'}`}>{f}</span>)}
                </div>
              </div>
              <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup"><i className="fas fa-xmark"></i></button>
            </div>

            <div className="tx-drawer-body">
              <section>
                <h4 className="tx-section-title">Informasi</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
                  <div><div style={{ color: 'var(--text-muted)' }}>Store</div><strong>{trx.store}</strong></div>
                  <div><div style={{ color: 'var(--text-muted)' }}>Shift</div><strong>{trx.shift}</strong></div>
                  <div><div style={{ color: 'var(--text-muted)' }}>Kasir</div><strong>{trx.cashier}</strong></div>
                  <div><div style={{ color: 'var(--text-muted)' }}>Customer</div><strong>{trx.customer}</strong></div>
                  <div><div style={{ color: 'var(--text-muted)' }}>Metode</div><strong style={{ textTransform: 'capitalize' }}>{trx.payment}</strong></div>
                  <div><div style={{ color: 'var(--text-muted)' }}>ID Trx</div><strong style={{ fontFamily: 'monospace' }}>{trx.id}</strong></div>
                </div>
              </section>

              <section>
                <h4 className="tx-section-title">Item</h4>
                <div>
                  {trx.items.map((it) => (
                    <div className="tx-line-item" key={it.sku}>
                      <div>
                        <div className="name">{it.name}</div>
                        <div className="meta">{it.sku} · {it.qty} × {formatIDR(it.price)}</div>
                      </div>
                      <div className="amt">{formatIDR(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="tx-section-title">Ringkasan</h4>
                <div className="tx-totals">
                  <div className="row"><span>Subtotal</span><span>{formatIDR(trx.subtotal)}</span></div>
                  {trx.discount > 0 && <div className="row"><span>Diskon</span><span>−{formatIDR(trx.discount)}</span></div>}
                  {trx.voucher  > 0 && <div className="row"><span>Voucher</span><span>−{formatIDR(trx.voucher)}</span></div>}
                  <div className="row"><span>Pajak (11%)</span><span>{formatIDR(trx.tax)}</span></div>
                  <div className="row grand"><span>Total</span><span>{formatIDR(trx.total)}</span></div>
                </div>
              </section>

              {trx.refund && (
                <section>
                  <h4 className="tx-section-title">Detail Refund</h4>
                  <div className="alert alert-info" style={{ marginBottom: 0 }}>
                    <div style={{ fontSize: 12 }}>
                      <strong>{trx.refund.id}</strong> · {formatIDR(trx.refund.amount)} · {trx.refund.reason}
                    </div>
                    <div style={{ fontSize: 11, opacity: 0.85 }}>oleh {trx.refund.by} · {formatDate(trx.refund.at)}</div>
                  </div>
                </section>
              )}

              <section>
                <h4 className="tx-section-title">Audit Trail</h4>
                <div className="tx-audit">
                  {trx.audit.map((a) => (
                    <div className={classNames('tx-audit-row', a.kind)} key={a.id}>
                      <div><strong>{a.actor}</strong> · {a.action}</div>
                      {a.detail && <div>{a.detail}</div>}
                      <div className="ts">{formatDate(a.ts)} · {new Date(a.ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="tx-drawer-foot">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onPrint(trx)}>
                <i className="fas fa-print"></i> Cetak Ulang
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => onSend(trx)}>
                <i className="fas fa-paper-plane"></i> Kirim Invoice
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onRefund(trx)}
                disabled={trx.status === 'void' || trx.status === 'refund'}
              >
                <i className="fas fa-rotate-left"></i> Refund
              </button>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
                onClick={() => onVoid(trx)}
                disabled={trx.status === 'void'}
              >
                <i className="fas fa-ban"></i> Void
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default TransactionDrawer;
