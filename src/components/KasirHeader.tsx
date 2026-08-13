import React from 'react';
import type { ShiftInfo, HoldOrder } from '../lib/kasir.types';
import { classNames } from '../lib/format';

interface Props {
  shift: ShiftInfo;
  holdOrders: HoldOrder[];
  onOpenHold: () => void;
}

export const KasirHeader: React.FC<Props> = ({ shift, holdOrders, onOpenHold }) => {
  return (
    <div className="kasir-header" role="region" aria-label="Info shift & invoice">
      <div className="group">
        <span className="pulse"></span>
        <span><strong>Shift Aktif</strong> · {shift.id}</span>
      </div>
      <div className="divider"></div>
      <div className="group"><i className="fas fa-store"></i><span><strong>{shift.store}</strong></span></div>
      <div className="divider"></div>
      <div className="group"><i className="fas fa-user"></i><span>{shift.cashier}</span></div>
      <div className="divider"></div>
      <div className="group"><i className="fas fa-clock"></i><span>Buka {shift.openedAt}</span></div>
      <div style={{ flex: 1 }}></div>
      <div className="group">
        <span>Invoice</span>
        <span className="badge-inv">{shift.invoiceNo}</span>
      </div>
      <button
        type="button"
        className={classNames('btn', 'btn-secondary', 'btn-sm')}
        onClick={onOpenHold}
        aria-label="Buka daftar order tertahan"
      >
        <i className="fas fa-pause"></i> Hold Order
        {holdOrders.length > 0 && (
          <span className="badge badge-warning" style={{ marginLeft: 4 }}>{holdOrders.length}</span>
        )}
      </button>
    </div>
  );
};

export default KasirHeader;
