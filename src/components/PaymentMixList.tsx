import React from 'react';
import type { PaymentMix } from '../lib/dashboard.types';
import { formatIDR } from '../lib/format';

interface Props { payments: PaymentMix[]; }

const METHOD_ICON: Record<PaymentMix['method'], string> = {
  cash:   'fa-money-bill-wave',
  qris:   'fa-qrcode',
  ewallet:'fa-mobile-screen',
  debit:  'fa-credit-card',
  credit: 'fa-credit-card',
};

export const PaymentMixList: React.FC<Props> = ({ payments }) => {
  const total = payments.reduce((a, p) => a + p.amount, 0) || 1;
  return (
    <div className="card" role="region" aria-label="Metode pembayaran">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Payment Mix</h3>
        <span className="badge badge-info">{payments.length} metode</span>
      </div>
      {payments.map((p) => {
        const pct = (p.amount / total) * 100;
        return (
          <div className="pay-row" key={p.method}>
            <span className="pay-icon"><i className={`fas ${METHOD_ICON[p.method]}`}></i></span>
            <div style={{ minWidth: 0, flex: '0 0 auto' }}>
              <div className="pay-name">{p.method}</div>
              <div className="pay-meta">{p.count} trx · {pct.toFixed(1)}%</div>
            </div>
            <div className="pay-bar"><span style={{ width: `${pct}%` }}></span></div>
            <div className="pay-amt">{formatIDR(p.amount, { compact: true })}</div>
          </div>
        );
      })}
    </div>
  );
};

export default PaymentMixList;
