import React from 'react';
import { formatIDR } from '../lib/format';

interface DonutDatum { name: string; value: number; color: string; }

const Donut: React.FC<{ data: DonutDatum[] }> = ({ data }) => {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = 70;
  const cx = 90;
  const cy = 90;
  type ArcDatum = { dPath: string; color: string; name: string; pct: number };
  type Acc = { value: number; list: ArcDatum[] };
  const arcs: ArcDatum[] = data.reduce((acc: Acc, d) => {
    const start = (acc.value / total) * 2 * Math.PI - Math.PI / 2;
    const next = acc.value + d.value;
    const end = (next / total) * 2 * Math.PI - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const dPath = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
    acc.list.push({ dPath, color: d.color, name: d.name, pct: (d.value / total) * 100 });
    acc.value = next;
    return acc;
  }, { value: 0, list: [] as ArcDatum[] }).list;

  return (
    <div className="kt-donut-wrap">
      <svg className="kt-donut" viewBox="0 0 180 180" aria-label="Distribusi omzet per kategori">
        <circle cx={cx} cy={cy} r={r} fill="var(--bg-soft)" />
        {arcs.map((a, i) => (
          <path key={i} d={a.dPath} fill="none" stroke={a.color} strokeWidth="28" />
        ))}
        <circle cx={cx} cy={cy} r={r - 22} fill="var(--bg-white)" />
        <text x={cx} y={cy - 4} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>Total</text>
        <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: 'var(--text-primary)', fontFamily: 'Inter' }}>
          {data.length} ktg
        </text>
      </svg>
      <div className="kt-legend">
        {arcs.map((a) => (
          <div className="kt-legend-row" key={a.name}>
            <span className="swatch" style={{ background: a.color }}></span>
            <span className="name">{a.name}</span>
            <span className="pct">{a.pct.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface StackedRow {
  name: string;
  total: number;
  per: Array<{ storeId: string; storeName: string; qty: number }>;
}

const Stacked: React.FC<{ data: StackedRow[]; storeColors: string[]; storeNames: string[] }> = ({ data, storeColors, storeNames }) => {
  return (
    <div className="kt-stack">
      {data.map((row) => (
        <div className="kt-stack-row" key={row.name}>
          <span className="name">{row.name}</span>
          <div className="kt-stack-bar" title={row.per.map((p) => `${p.storeName}: ${formatIDR(p.qty, { compact: true })}`).join('\n')}>
            {row.per.map((p, i) => {
              const pct = (p.qty / row.total) * 100;
              if (pct < 1) return null;
              return (
                <span
                  key={p.storeId}
                  style={{ width: `${pct}%`, background: storeColors[i % storeColors.length] }}
                >
                  {pct >= 8 ? formatIDR(p.qty, { compact: true }) : ''}
                </span>
              );
            })}
          </div>
          <span className="total">{formatIDR(row.total, { compact: true })}</span>
        </div>
      ))}
      <div className="kt-stack-legend">
        {storeNames.map((n, i) => (
          <span className="item" key={n}>
            <span className="swatch" style={{ background: storeColors[i % storeColors.length] }}></span>{n}
          </span>
        ))}
      </div>
    </div>
  );
};

interface Props {
  donut: DonutDatum[];
  stacked: StackedRow[];
  storeColors: string[];
  storeNames: string[];
}

const KategoriCharts: React.FC<Props> = ({ donut, stacked, storeColors, storeNames }) => (
  <div className="kt-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 8 }}>
        <h3 className="section-title">Persentase Penjualan per Kategori</h3>
        <span className="badge badge-info">Donut</span>
      </div>
      <Donut data={donut} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 8 }}>
        <h3 className="section-title">Penjualan per Cabang</h3>
        <span className="badge badge-info">Stacked</span>
      </div>
      <Stacked data={stacked} storeColors={storeColors} storeNames={storeNames} />
    </div>
  </div>
);

export default KategoriCharts;
