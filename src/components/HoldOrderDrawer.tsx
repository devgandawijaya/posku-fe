import React from 'react';
import type { HoldOrder } from '../lib/kasir.types';
import { formatIDR, classNames } from '../lib/format';

interface Props {
  open: boolean;
  onClose: () => void;
  holdOrders: HoldOrder[];
  onRecall: (id: string) => void;
  onRemove: (id: string) => void;
}

export const HoldOrderDrawer: React.FC<Props> = ({ open, onClose, holdOrders, onRecall, onRemove }) => {
  return (
    <>
      <div className={classNames('hold-drawer-backdrop', open && 'open')} onClick={onClose}></div>
      <aside className={classNames('hold-drawer', open && 'open')} aria-label="Order tertahan">
        <div className="hold-drawer-head">
          <h3><i className="fas fa-pause" style={{ marginRight: 6, color: 'var(--warning)' }}></i>Hold Order</h3>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </div>
        <div className="hold-drawer-list">
          {holdOrders.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              Tidak ada order tertahan.
            </div>
          ) : holdOrders.map((h) => (
            <div className="hold-row" key={h.id}>
              <div>
                <div className="id">{h.id}</div>
                <div className="meta">{h.customer} · {h.itemCount} item · {h.savedAt}</div>
                <div className="meta">Kasir: {h.cashier}</div>
              </div>
              <div className="amt">{formatIDR(h.total)}</div>
              <div className="actions">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => { onRecall(h.id); onClose(); }}>
                  <i className="fas fa-rotate-left"></i> Recall
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => onRemove(h.id)}>
                  <i className="fas fa-trash"></i> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default HoldOrderDrawer;
