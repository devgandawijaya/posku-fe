import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

export interface MutationRow {
  productId: string;
  sku: string;
  name: string;
  store: string;
  initial: number;
  masuk: number;
  keluar: number;
  transferIn: number;
  transferOut: number;
  adjustment: number;
  final: number;
  value: number;
}

interface Props {
  rows: MutationRow[];
}

const Cell: React.FC<{ n: number; tone: 'in' | 'out' | 'adj' | 'xfer' | 'end' | 'zero' }> = ({ n, tone }) => {
  if (n === 0) return <div className="mut-cell zero">0</div>;
  const sign = n > 0 ? '+' : '';
  return <div className={`mut-cell ${tone}`}>{sign}{formatNumber(n)}</div>;
};

const LaporanStokTable: React.FC<Props> = ({ rows }) => (
  <div className="table-container">
    <table className="data-table">
      <thead>
        <tr>
          <th>SKU</th>
          <th>Nama Produk</th>
          <th>Cabang / Gudang</th>
          <th className="text-right">Stok Awal</th>
          <th className="text-right">Masuk</th>
          <th className="text-right">Keluar</th>
          <th className="text-right">Transfer</th>
          <th className="text-right">Adjustment</th>
          <th className="text-right">Stok Akhir</th>
          <th className="text-right">Total Nilai</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={10} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
              <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada mutasi sesuai filter.
            </td>
          </tr>
        ) : rows.map((r, i) => (
          <tr key={`${r.sku}-${r.store}-${i}`}>
            <td>
              <div className="font-medium" style={{ fontFamily: 'monospace', fontSize: 12 }}>{r.sku}</div>
            </td>
            <td>
              <div className="font-medium">{r.name}</div>
            </td>
            <td>
              <span className="kt-scope-pill"><i className="fas fa-store" style={{ fontSize: 9 }}></i> {r.store}</span>
            </td>
            <td><Cell n={r.initial}    tone="zero" /></td>
            <td><Cell n={r.masuk}      tone="in"   /></td>
            <td><Cell n={-r.keluar}    tone="out"  /></td>
            <td>
              <div className="mut-pair">
                <span className="mut-cell xfer">+{formatNumber(r.transferIn)}</span>
                <span className="sep">/</span>
                <span className="mut-cell out">−{formatNumber(r.transferOut)}</span>
              </div>
            </td>
            <td>
              <Cell n={r.adjustment} tone="adj" />
            </td>
            <td><Cell n={r.final}      tone="end" /></td>
            <td className="text-right font-medium">{formatIDR(r.value, { compact: true })}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default LaporanStokTable;
