import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

// === Penjualan per outlet (horizontal bar) ===
const HBar: React.FC<{ data: Array<{ name: string; value: number; format: 'idr' | 'n' }> }> = ({ data }) => {
  if (data.length === 0) {
    return <div className="ot-empty"><i className="fas fa-chart-bar"></i><span>Belum ada data</span></div>;
  }
  const maxV = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="ot-hbar">
      {data.map((d) => {
        const pct = (d.value / maxV) * 100;
        const txt = d.format === 'idr' ? formatIDR(d.value, { compact: true }) : formatNumber(d.value);
        return (
          <div className="row" key={d.name}>
            <div className="label" title={d.name}>{d.name}</div>
            <div className="track">
              <div className="fill" style={{ width: `${pct.toFixed(1)}%` }} />
            </div>
            <div className="val">{txt}</div>
          </div>
        );
      })}
    </div>
  );
};

const PenjualanPerOutlet: React.FC<{ data: Array<{ name: string; sales: number }> }> = ({ data }) => (
  <div className="card">
    <div className="section-header" style={{ marginBottom: 6 }}>
      <h3 className="section-title">Penjualan per Outlet</h3>
      <span className="badge badge-info">Top {data.length}</span>
    </div>
    <HBar data={data.map((d) => ({ name: d.name, value: d.sales, format: 'idr' }))} />
  </div>
);

const TrxPerOutlet: React.FC<{ data: Array<{ name: string; trx: number }> }> = ({ data }) => (
  <div className="card">
    <div className="section-header" style={{ marginBottom: 6 }}>
      <h3 className="section-title">Transaksi per Outlet</h3>
      <span className="badge badge-info">Top {data.length}</span>
    </div>
    <HBar data={data.map((d) => ({ name: d.name, value: d.trx, format: 'n' }))} />
  </div>
);

// === Trend penjualan 12 bulan (line) ===
const TrendLine: React.FC<{ data: Array<{ label: string; nominal: number }> }> = ({ data }) => {
  const W = 480, H = 220;
  const PAD_L = 44, PAD_R = 12, PAD_T = 12, PAD_B = 28;
  const maxV = Math.max(1, ...data.map((d) => d.nominal));
  const stepX = data.length > 1 ? (W - PAD_L - PAD_R) / (data.length - 1) : 0;
  const yAt = (v: number) => H - PAD_B - (v / maxV) * (H - PAD_T - PAD_B);
  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d.nominal).toFixed(1)}`).join(' ');
  const area = `${line} L ${(PAD_L + (data.length - 1) * stepX).toFixed(1)} ${(H - PAD_B).toFixed(1)} L ${PAD_L} ${(H - PAD_B).toFixed(1)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const fmt = (v: number) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(0)}jt` : `${(v / 1_000).toFixed(0)}rb`);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tren penjualan 12 bulan">
      <defs>
        <linearGradient id="ot-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => {
        const y = yAt(maxV * t);
        return (
          <g key={t}>
            <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="var(--border-soft)" strokeWidth="1" />
            <text x={PAD_L - 6} y={y + 3} textAnchor="end" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>{fmt(maxV * t)}</text>
          </g>
        );
      })}
      <path d={area} fill="url(#ot-area)" />
      <path d={line} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={PAD_L + i * stepX} cy={yAt(d.nominal)} r="3" fill="#059669" />
          <title>{`${d.label}: ${formatIDR(d.nominal)}`}</title>
        </g>
      ))}
      {data.map((d, i) => (
        <text key={`x${i}`} x={PAD_L + i * stepX} y={H - 8} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>
          {d.label}
        </text>
      ))}
    </svg>
  );
};

const TrendChart: React.FC<{ data: Array<{ label: string; nominal: number }> }> = ({ data }) => (
  <div className="card">
    <div className="section-header" style={{ marginBottom: 6 }}>
      <h3 className="section-title">Trend Penjualan</h3>
      <span className="badge badge-info">12 bulan</span>
    </div>
    <div className="ot-line"><TrendLine data={data} /></div>
  </div>
);

// === Status donut ===
const DonutStatus: React.FC<{ data: Array<{ label: string; value: number; color: string }> }> = ({ data }) => {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = 60, cx = 80, cy = 80;
  type Arc = { dPath: string; color: string; label: string; value: number };
  type Acc = { value: number; list: Arc[] };
  const arcs = data.reduce<Acc>((acc, d) => {
    const start = (acc.value / total) * 2 * Math.PI - Math.PI / 2;
    const next = acc.value + d.value;
    const end = (next / total) * 2 * Math.PI - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end),   y2 = cy + r * Math.sin(end);
    acc.list.push({ dPath: `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`, color: d.color, label: d.label, value: d.value });
    acc.value = next;
    return acc;
  }, { value: 0, list: [] }).list;
  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Status Outlet</h3>
        <span className="badge badge-info">{total} outlet</span>
      </div>
      <div className="ot-donut-wrap">
        <svg className="ot-donut" viewBox="0 0 160 160" aria-label="Distribusi status">
          <circle cx={cx} cy={cy} r={r} fill="var(--bg-soft)" />
          {arcs.map((a, i) => <path key={i} d={a.dPath} fill="none" stroke={a.color} strokeWidth="22" />)}
          <circle cx={cx} cy={cy} r={r - 14} fill="var(--bg-white)" />
          <text x={cx} y={cy - 2} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>Total</text>
          <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: 'var(--text-primary)', fontFamily: 'Inter' }}>{total}</text>
        </svg>
        <div className="ot-legend">
          {arcs.map((a) => (
            <div className="row" key={a.label}>
              <span className="swatch" style={{ background: a.color }}></span>
              <span className="name">{a.label}</span>
              <span className="val">{a.value} ({((a.value / total) * 100).toFixed(0)}%)</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// === Trx dist: dgn vs tanpa (stacked bar) ===
const TrxDist: React.FC<{ withTrx: number; noTrx: number }> = ({ withTrx, noTrx }) => {
  const total = withTrx + noTrx || 1;
  const wPct = (withTrx / total) * 100;
  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Outlet dgn vs tanpa Transaksi</h3>
        <span className="badge badge-info">{total} outlet</span>
      </div>
      <div className="ot-stacked-bar" role="img" aria-label="Distribusi outlet dengan vs tanpa transaksi">
        <div className="seg on" style={{ width: `${wPct}%` }} title={`${withTrx} outlet dengan transaksi`}>
          {wPct > 12 ? <span><i className="fas fa-cash-register"></i> {withTrx} dgn Trx</span> : null}
        </div>
        <div className="seg off" style={{ width: `${(100 - wPct).toFixed(1)}%` }} title={`${noTrx} outlet tanpa transaksi`}>
          {(100 - wPct) > 12 ? <span><i className="fas fa-minus-circle"></i> {noTrx} tanpa</span> : null}
        </div>
      </div>
      <div className="ot-stacked-meta">
        <div><span className="dot on"></span>Dgn Transaksi <strong>{withTrx}</strong> ({wPct.toFixed(0)}%)</div>
        <div><span className="dot off"></span>Tanpa Transaksi <strong>{noTrx}</strong> ({(100 - wPct).toFixed(0)}%)</div>
      </div>
    </div>
  );
};

// === Outlet baru per bulan (vertical bar) ===
const NewOutletBar: React.FC<{ data: Array<{ month: string; count: number }> }> = ({ data }) => {
  const W = 480, H = 200;
  const PAD_L = 28, PAD_R = 12, PAD_T = 12, PAD_B = 24;
  const maxV = Math.max(1, ...data.map((d) => d.count));
  const barW = (W - PAD_L - PAD_R) / data.length;
  return (
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Outlet Baru</h3>
        <span className="badge badge-info">12 bulan</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Outlet baru per bulan">
        <line x1={PAD_L} x2={W - PAD_R} y1={H - PAD_B} y2={H - PAD_B} stroke="var(--border-soft)" />
        {data.map((d, i) => {
          const h = (d.count / maxV) * (H - PAD_T - PAD_B);
          const x = PAD_L + i * barW + barW * 0.2;
          const y = H - PAD_B - h;
          const w = barW * 0.6;
          return (
            <g key={d.month}>
              <rect x={x} y={y} width={w} height={h} fill="#059669" rx="3" />
              {d.count > 0 && (
                <text x={x + w / 2} y={y - 3} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-secondary)', fontWeight: 700, fontFamily: 'Inter' }}>{d.count}</text>
              )}
              <text x={x + w / 2} y={H - 8} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>{d.month}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface Props {
  salesByOutlet: Array<{ name: string; sales: number }>;
  trxByOutlet: Array<{ name: string; trx: number }>;
  salesTrend: Array<{ month: number; label: string; nominal: number }>;
  statusDist: Array<{ label: string; value: number; color: string }>;
  trxDist: { withTrx: number; noTrx: number };
  newOutletTrend: Array<{ month: string; count: number }>;
}

const OutletCharts: React.FC<Props> = (p) => (
  <div className="ot-charts">
    <div className="ot-row two">
      <PenjualanPerOutlet data={p.salesByOutlet} />
      <TrxPerOutlet data={p.trxByOutlet} />
    </div>
    <div className="ot-row two">
      <TrendChart data={p.salesTrend} />
      <DonutStatus data={p.statusDist} />
    </div>
    <div className="ot-row two">
      <TrxDist withTrx={p.trxDist.withTrx} noTrx={p.trxDist.noTrx} />
      <NewOutletBar data={p.newOutletTrend} />
    </div>
  </div>
);

export default OutletCharts;
