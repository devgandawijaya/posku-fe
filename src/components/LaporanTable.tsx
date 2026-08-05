import React from 'react';
import type { Transaction } from '../lib/transaction.types';
import { formatIDR, formatDate } from '../lib/format';

interface Props {
  rows: Transaction[];
  onDetail: (t: Transaction) => void;
  onPrint: (t: Transaction) => void;
}

const STATUS_BADGE: Record<Transaction['status'], string> = {
  lunas: 'badge-success', pending: 'badge-warning', refund: 'badge-info', void: 'badge-danger',
};

const LaporanTable: React.FC<Props> = ({ rows, onDetail, onPrint }) => (
  <div className="table-container">
    <table className="data-table">
      <thead>
        <tr>
          <th>No. Transaksi</th>
          <th>Tanggal / Waktu</th>
          <th>Cabang Toko</th>
          <th>Nama Kasir</th>
          <th>Item Dibeli</th>
          <th className="text-right">Total Bayar</th>
          <th className="text-center">Payment</th>
          <th className="text-center">Status</th>
          <th className="text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={9} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
              <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada transaksi sesuai filter.
            </td>
          </tr>
        ) : rows.map((t) => {
          const items = t.items.map((i) => i.name).join(', ');
          return (
            <tr key={t.id}>
              <td className="font-medium" style={{ fontFamily: 'monospace', fontSize: 12 }}>{t.invoiceNo}</td>
              <td>
                <div>{formatDate(t.date)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{new Date(t.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
              </td>
              <td>
                <div className="font-medium">{t.store}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Shift {t.shift}</div>
              </td>
              <td>{t.cashier}</td>
              <td style={{ maxWidth: 220 }}>
                <div style={{ fontSize: 12, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={items}>
                  {items}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{t.items.reduce((a, x) => a + x.qty, 0)} item</div>
              </td>
              <td className="text-right font-medium">{formatIDR(t.total)}</td>
              <td className="text-center" style={{ textTransform: 'capitalize' }}>{t.payment}</td>
              <td className="text-center">
                <span className={`badge ${STATUS_BADGE[t.status]}`}>{t.status}</span>
              </td>
              <td className="text-center">
                <div className="ms-actions">
                  <button className="btn-icon" onClick={() => onDetail(t)} aria-label="Detail" title="Detail"><i className="fas fa-eye"></i></button>
                  <button className="btn-icon" onClick={() => onPrint(t)} aria-label="Print" title="Print Struk"><i className="fas fa-print"></i></button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default LaporanTable;
