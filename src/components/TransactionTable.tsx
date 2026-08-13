import React from 'react';
import type { Transaction, SortKey, SortDir } from '../lib/transaction.types';
import { formatIDR, formatDate, classNames } from '../lib/format';

interface Props {
  rows: Transaction[];
  page: number;
  totalPages: number;
  pageSize: number;
  onPage: (n: number) => void;
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (k: SortKey) => void;
  onOpen: (t: Transaction) => void;
}

const STATUS_BADGE: Record<Transaction['status'], string> = {
  lunas: 'badge-success', pending: 'badge-warning', refund: 'badge-info', void: 'badge-danger',
};

const SYNC_LABEL: Record<Transaction['sync'], { cls: string; label: string }> = {
  synced:  { cls: 'ok',      label: 'Synced' },
  pending: { cls: 'pending', label: 'Pending' },
  failed:  { cls: 'failed',  label: 'Gagal'  },
};

const FlagChip: React.FC<{ kind: 'refund' | 'void' | 'manual-discount' | 'unsynced' }> = ({ kind }) => {
  const map: Record<typeof kind, { cls: string; icon: string; label: string }> = {
    'refund':         { cls: 'refund',   icon: 'fa-rotate-left',  label: 'Refund' },
    'void':           { cls: 'void',     icon: 'fa-ban',         label: 'Void' },
    'manual-discount':{ cls: 'discount', icon: 'fa-percent',     label: 'Disc Manual' },
    'unsynced':       { cls: 'void',     icon: 'fa-cloud-xmark', label: 'Unsynced' },
  };
  const m = map[kind];
  return <span className={`audit-flag ${m.cls}`}><i className={`fas ${m.icon}`}></i>{m.label}</span>;
};

const SortHeader: React.FC<{ k: SortKey; active: SortKey; dir: SortDir; onSort: (k: SortKey) => void; children: React.ReactNode; align?: 'right' | 'center' }> = ({ k, active, dir, onSort, children, align }) => (
  <th
    className={classNames('sortable', active === k && 'active', align === 'right' && 'text-right', align === 'center' && 'text-center')}
    onClick={() => onSort(k)}
  >
    {children}
    <span className="sort-ind">
      {active === k ? (dir === 'asc' ? '▲' : '▼') : '↕'}
    </span>
  </th>
);

export const TransactionTable: React.FC<Props> = (p) => (
  <>
    <div className="table-container" style={{ borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
      <table className="data-table">
        <thead>
          <tr>
            <SortHeader k="date"      active={p.sortKey} dir={p.sortDir} onSort={p.onSort}>Tanggal / Invoice</SortHeader>
            <th>Store · Shift</th>
            <SortHeader k="customer"  active={p.sortKey} dir={p.sortDir} onSort={p.onSort}>Customer · Kasir</SortHeader>
            <SortHeader k="total"     active={p.sortKey} dir={p.sortDir} onSort={p.onSort} align="right">Total</SortHeader>
            <th className="text-center">Bayar</th>
            <SortHeader k="status"    active={p.sortKey} dir={p.sortDir} onSort={p.onSort} align="center">Status</SortHeader>
            <th className="text-center">Sync · Audit</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>
                Tidak ada transaksi sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((t) => (
            <tr key={t.id}>
              <td>
                <div className="font-medium">{t.invoiceNo}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(t.date)} · {new Date(t.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</div>
              </td>
              <td>
                <div className="font-medium">{t.store}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.shift}</div>
              </td>
              <td>
                <div className="font-medium">{t.customer}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Kasir: {t.cashier}</div>
              </td>
              <td className="text-right font-medium">{formatIDR(t.total)}</td>
              <td className="text-center" style={{ textTransform: 'capitalize' }}>{t.payment}</td>
              <td className="text-center">
                <span className={`badge ${STATUS_BADGE[t.status]}`}>{t.status}</span>
              </td>
              <td className="text-center">
                <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
                  <span className={`sync-tag ${SYNC_LABEL[t.sync].cls}`}>
                    <span className="dot"></span>{SYNC_LABEL[t.sync].label}
                  </span>
                  {t.flags.map((f) => <FlagChip key={f} kind={f} />)}
                </div>
              </td>
              <td className="text-center">
                <div className="row-actions">
                  <button className="btn-icon" onClick={() => p.onOpen(t)} aria-label="Detail" title="Detail"><i className="fas fa-eye"></i></button>
                  <button className="btn-icon" aria-label="Cetak ulang struk" title="Cetak ulang"><i className="fas fa-print"></i></button>
                  <button className="btn-icon" aria-label="Refund" title="Refund" disabled={t.status === 'void' || t.status === 'refund'}><i className="fas fa-rotate-left"></i></button>
                  <button className="btn-icon" aria-label="Void" title="Void" disabled={t.status === 'void'}><i className="fas fa-ban"></i></button>
                  <button className="btn-icon" aria-label="Kirim invoice" title="Kirim invoice"><i className="fas fa-paper-plane"></i></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="tx-pager">
      <span>
        Halaman <strong>{p.page}</strong> dari <strong>{p.totalPages}</strong>
        {' · '}{p.rows.length === 0 ? 0 : ((p.page - 1) * p.pageSize) + 1}–{Math.min(p.page * p.pageSize, p.rows.length)} dari {p.rows.length}
      </span>
      <div className="right">
        <button type="button" className="pg-btn" disabled={p.page <= 1} onClick={() => p.onPage(p.page - 1)} aria-label="Sebelumnya">
          <i className="fas fa-chevron-left"></i>
        </button>
        <button type="button" className="pg-btn" disabled={p.page >= p.totalPages} onClick={() => p.onPage(p.page + 1)} aria-label="Berikutnya">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  </>
);

export default TransactionTable;
