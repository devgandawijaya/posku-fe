import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

interface AreaProps { data: Array<{ date: string; pendapatan: number; pengeluaran: number }>; }

const AreaCashFlow: React.FC<AreaProps> = ({ data }) => {
  const W = 480, H = 220;
  const PAD_L = 44, PAD_R = 12, PAD_T = 12, PAD_B = 28;
  const maxV = Math.max(1, ...data.flatMap((d) => [d.pendapatan, d.pengeluaran]));
  const stepX = data.length > 1 ? (W - PAD_L - PAD_R) / (data.length - 1) : 0;
  const yAt = (v: number) => H - PAD_B - (v / maxV) * (H - PAD_T - PAD_B);
  const line = (key: 'pendapatan' | 'pengeluaran') =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d[key]).toFixed(1)}`).join(' ');
  const area = (key: 'pendapatan' | 'pengeluaran') =>
    `${line(key)} L ${(PAD_L + (data.length - 1) * stepX).toFixed(1)} ${(H - PAD_B).toFixed(1)} L ${PAD_L} ${(H - PAD_B).toFixed(1)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="lk-area">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cash flow">
        <defs>
          <linearGradient id="lk-area-in" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lk-area-out" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((p) => {
          const y = yAt(maxV * p);
          return (
            <g key={p}>
              <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="var(--border-soft)" strokeWidth="1" />
              <text x={PAD_L - 6} y={y + 3} textAnchor="end" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>
                {formatIDR(maxV * p, { compact: true })}
              </text>
            </g>
          );
        })}
        <path d={area('pendapatan')}  fill="url(#lk-area-in)"  />
        <path d={area('pengeluaran')} fill="url(#lk-area-out)" />
        <path d={line('pendapatan')}   fill="none" stroke="#059669" strokeWidth="2.5" />
        <path d={line('pengeluaran')}  fill="none" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 3" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={PAD_L + i * stepX} cy={yAt(d.pendapatan)}  r="2.5" fill="#059669" />
            <circle cx={PAD_L + i * stepX} cy={yAt(d.pengeluaran)} r="2.5" fill="#EF4444" />
          </g>
        ))}
        {data.map((d, i) => {
          const step = Math.max(1, Math.floor(data.length / 8));
          if (i % step !== 0 && i !== data.length - 1) return null;
          return (
            <text key={`x${i}`} x={PAD_L + i * stepX} y={H - 8} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>
              {d.date.slice(5)}
            </text>
          );
        })}
      </svg>
      <div className="lk-area-legend">
        <span className="item"><span className="swatch" style={{ background: '#059669' }}></span>Pendapatan</span>
        <span className="item"><span className="swatch" style={{ background: '#EF4444' }}></span>Pengeluaran</span>
      </div>
    </div>
  );
};

interface BarProps { data: Array<{ name: string; pendapatan: number; labaBersih: number }>; }

const BarCompare: React.FC<BarProps> = ({ data }) => {
  const maxV = Math.max(1, ...data.flatMap((d) => [d.pendapatan, d.labaBersih]));
  return (
    <div className="lk-bar">
      {data.map((d) => (
        <div className="lk-bar-row" key={d.name}>
          <span className="name">{d.name}</span>
          <div className="lk-bar-bars">
            <div className="row">
              <span className="label">Pendapatan</span>
              <div className="track"><div className="fill in" style={{ width: `${(d.pendapatan / maxV) * 100}%` }}></div></div>
              <span className="val">{formatIDR(d.pendapatan, { compact: true })}</span>
            </div>
            <div className="row">
              <span className="label">Laba</span>
              <div className="track"><div className="fill net" style={{ width: `${(d.labaBersih / maxV) * 100}%` }}></div></div>
              <span className="val">{formatIDR(d.labaBersih, { compact: true })}</span>
            </div>
          </div>
        </div>
      ))}
      <div className="lk-bar-legend">
        <span className="item"><span className="swatch" style={{ background: 'linear-gradient(90deg, #34D399, #059669)' }}></span>Pendapatan</span>
        <span className="item"><span className="swatch" style={{ background: 'linear-gradient(90deg, #FBBF24, #D97706)' }}></span>Laba</span>
      </div>
    </div>
  );
};

interface DonutProps { data: Array<{ name: string; value: number; pct: number; color: string }>; }

const DonutExpense: React.FC<DonutProps> = ({ data }) => {
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = 60, cx = 80, cy = 80;
  type Arc = { dPath: string; color: string; name: string; pct: number };
  type Acc = { value: number; list: Arc[] };
  const arcs = data.reduce<Acc>((acc, d) => {
    const start = (acc.value / total) * 2 * Math.PI - Math.PI / 2;
    const next = acc.value + d.value;
    const end = (next / total) * 2 * Math.PI - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end),   y2 = cy + r * Math.sin(end);
    const dPath = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
    acc.list.push({ dPath, color: d.color, name: d.name, pct: d.pct });
    acc.value = next;
    return acc;
  }, { value: 0, list: [] }).list;

  return (
    <div className="lk-donut-wrap">
      <svg className="lk-donut" viewBox="0 0 160 160" aria-label="Breakdown pengeluaran">
        <circle cx={cx} cy={cy} r={r} fill="var(--bg-soft)" />
        {arcs.map((a, i) => (
          <path key={i} d={a.dPath} fill="none" stroke={a.color} strokeWidth="22" />
        ))}
        <circle cx={cx} cy={cy} r={r - 14} fill="var(--bg-white)" />
        <text x={cx} y={cy - 2} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>Total</text>
        <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: 'var(--text-primary)', fontFamily: 'Inter' }}>
          {formatIDR(total, { compact: true })}
        </text>
      </svg>
      <div className="lp-pay-legend">
        {arcs.map((a) => (
          <div className="row" key={a.name}>
            <span className="swatch" style={{ background: a.color }}></span>
            <span className="name">{a.name}</span>
            <span className="val">{formatNumber(Math.round(a.pct))}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface Props {
  cashFlow: Array<{ date: string; pendapatan: number; pengeluaran: number }>;
  byStore: Array<{ name: string; pendapatan: number; labaBersih: number }>;
  expense: Array<{ name: string; value: number; pct: number; color: string }>;
}

const LaporanKeuanganCharts: React.FC<Props> = ({ cashFlow, byStore, expense }) => (
  <div className="lk-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Tren Cash Flow</h3>
        <span className="badge badge-info">{cashFlow.length} hari</span>
      </div>
      <AreaCashFlow data={cashFlow} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Pendapatan &amp; Laba per Cabang</h3>
        <span className="badge badge-info">{byStore.length} toko</span>
      </div>
      <BarCompare data={byStore} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Breakdown Pengeluaran</h3>
        <span className="badge badge-info">{expense.length} pos</span>
      </div>
      <DonutExpense data={expense} />
    </div>
  </div>
);

export default LaporanKeuanganCharts;
