import React from 'react';
import type { KpiProfit, PaymentMix, InventoryHealth, SaasSub } from '../lib/dashboard.types';
import { formatIDR, formatNumber, formatPercent } from '../lib/format';

interface Props {
  profit:    KpiProfit;
  payments:  PaymentMix[];
  inventory: InventoryHealth;
  saas:      SaasSub;
}

export const KpiRow: React.FC<Props> = ({ profit, payments, inventory, saas }) => {
  const totalPay = payments.reduce((a, p) => a + p.amount, 0) || 1;

  return (
    <div className="summary-cards">
      <div className="summary-card kpi-card tone-profit">
        <div className="summary-card-header">
          <div className="summary-icon bg-emerald"><i className="fas fa-chart-line"></i></div>
          <span className={`summary-percentage ${profit.delta >= 0 ? 'positive' : 'negative'}`}>
            <i className={`fas ${profit.delta >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}`}></i>
            {formatPercent(profit.delta, 1)}
          </span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(profit.net, { compact: true })}</h3>
          <p className="summary-title">Profit Bersih</p>
          <p className="kpi-sub">Margin {profit.margin.toFixed(1)}% · COGS {formatIDR(profit.cogs, { compact: true })} · OpEx {formatIDR(profit.opex, { compact: true })}</p>
        </div>
      </div>

      <div className="summary-card kpi-card tone-payment">
        <div className="summary-card-header">
          <div className="summary-icon bg-blue"><i className="fas fa-credit-card"></i></div>
          <span className="summary-percentage positive">
            <i className="fas fa-arrow-up"></i>+8.1%
          </span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(totalPay, { compact: true })}</h3>
          <p className="summary-title">Payment Volume</p>
          <p className="kpi-sub">{payments.reduce((a, p) => a + p.count, 0)} transaksi · {payments.length} metode</p>
        </div>
      </div>

      <div className="summary-card kpi-card tone-inventory">
        <div className="summary-card-header">
          <div className="summary-icon bg-amber"><i className="fas fa-boxes"></i></div>
          <span className="summary-percentage negative">
            <i className="fas fa-exclamation"></i>{inventory.lowStock + inventory.outOfStock} SKU
          </span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatNumber(inventory.totalSku)}</h3>
          <p className="summary-title">Inventory SKU</p>
          <p className="kpi-sub">Nilai {formatIDR(inventory.stockValue, { compact: true })} · Turnover {inventory.turnoverDays} hari</p>
        </div>
      </div>

      <div className="summary-card kpi-card tone-saas">
        <div className="summary-card-header">
          <div className="summary-icon bg-indigo"><i className="fas fa-cloud"></i></div>
          <span className="summary-percentage positive">
            <i className="fas fa-arrow-up"></i>{saas.plan}
          </span>
        </div>
        <div className="summary-card-body">
          <h3 className="summary-value">{formatIDR(saas.mrr, { compact: true })}</h3>
          <p className="summary-title">MRR · {saas.tenants} tenant / {saas.stores} toko</p>
          <p className="kpi-sub">ARR {formatIDR(saas.arr, { compact: true })} · Churn {saas.churn}% · {saas.renewals} renewal · {saas.trialExpiring} trial berakhir</p>
        </div>
      </div>
    </div>
  );
};

export default KpiRow;
