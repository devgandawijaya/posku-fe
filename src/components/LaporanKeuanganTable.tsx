import React from 'react';
import { formatIDR, classNames } from '../lib/format';

export interface PlRow {
  name: string;
  group: 'income' | 'cogs' | 'opex' | 'net';
  amount: number;
  perStore: Array<{ store: string; amount: number }>;
  isTotal?: boolean;
}

interface Group {
  key: 'income' | 'cogs' | 'opex' | 'net';
  label: string;
  rows: PlRow[];
}

interface Props {
  groups: Group[];
  base: number;
}

const fmtPct = (n: number) => `${(n * 100).toFixed(1)}%`;

const LaporanKeuanganTable: React.FC<Props> = ({ groups, base }) => {
  return (
    <div className="lk-pl">
      {groups.map((g) => (
        <div key={g.key}>
          <div className={classNames('lk-pl-group', g.key)}>{g.label}</div>
          {g.rows.map((r, i) => (
            <div
              key={`${g.key}-${i}`}
              className={classNames('lk-pl-row', r.isTotal && 'lk-pl-total')}
            >
              <div>
                <div className={classNames('name', r.isTotal && 'font-medium')}>{r.name}</div>
                {!r.isTotal && (
                  <div className="lk-pl-breakdown">
                    {r.perStore.map((p) => (
                      <span className="chip" key={p.store}>
                        {p.store.replace('Toko ', '').replace('Cabang ', 'C-')}: <strong>{formatIDR(p.amount, { compact: true })}</strong>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className={classNames('amt', r.group === 'income' ? 'in' : r.group === 'net' ? '' : 'out')}>
                {r.group === 'income' ? '+' : r.group === 'net' ? '' : '−'}{formatIDR(r.amount)}
              </div>
              <div className="pct">
                {fmtPct(r.amount / (base || 1))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default LaporanKeuanganTable;
