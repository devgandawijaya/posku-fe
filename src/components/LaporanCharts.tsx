import React from 'react';
import { formatIDR } from '../lib/format';

interface LineProps {
  data: Array<{ date: string; omzet: number }>;
}

const LineTrend: React.FC<LineProps> = ({ data }) => {
  const W = 480;
  const H = 220;
  const PAD_L = 44;
  const PAD_R = 12;
  const PAD_T = 12;
  const PAD_B = 28;
  const maxV = Math.max(1, ...data.map((d) => d.omzet));
  const stepX = data.length > 1 ? (W - PAD_L - PAD_R) / (data.length - 1) : 0;
  const yAt = (v: number) => H - PAD_B - (v / maxV) * (H - PAD_T - PAD_B);

  const path = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d.omzet).toFixed(1)}`)
    .join(' ');

  const area = `${path} L ${(PAD_L + (data.length - 1) * stepX).toFixed(1)} ${(H - PAD_B).toFixed(1)} L ${PAD_L} ${(H - PAD_B).toFixed(1)} Z`;

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="lp-line">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tren penjualan harian">
        <defs>
          <linearGradient id="lp-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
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
        <path d={area} fill="url(#lp-area)" />
        <path d={path} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={PAD_L + i * stepX} cy={yAt(d.omzet)} r="3" fill="#059669" />
            <title>{`${d.date}: ${formatIDR(d.omzet)}`}</title>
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
    </div>
  );
};

interface GroupProps {
  data: Array<{ name: string; omzet: number; trx: number }>;
}

const GroupedBar: React.FC<GroupProps> = ({ data }) => {
  const maxV = Math.max(1, ...data.flatMap((d) => [d.omzet, d.trx * 50_000]));
  return (
    <div className="lp-group">
      {data.map((d) => (
        <div className="lp-group-row" key={d.name}>
          <span className="name">{d.name}</span>
          <div className="lp-group-bars">
            <div className="bar omzet" style={{ width: `${Math.max(6, (d.omzet / maxV) * 100)}%` }} title={`Omzet ${formatIDR(d.omzet, { compact: true })}`}>
              {d.omzet > maxV * 0.15 ? formatIDR(d.omzet, { compact: true }) : ''}
            </div>
            <div className="bar trx" style={{ width: `${Math.max(6, ((d.trx * 50_000) / maxV) * 100)}%` }} title={`${d.trx} trx`}>
              {d.trx * 50_000 > maxV * 0.15 ? `${d.trx} trx` : ''}
            </div>
          </div>
        </div>
      ))}
      <div className="lp-group-legend">
        <span className="item"><span className="swatch" style={{ background: 'linear-gradient(180deg, #34D399, #059669)' }}></span>Omzet</span>
        <span className="item"><span className="swatch" style={{ background: 'linear-gradient(180deg, #FBBF24, #D97706)' }}></span>Transaksi (skala x50rb)</span>
      </div>
    </div>
  );
};

interface DonutProps {
  data: Array<{ method: string; amount: number; pct: number; color: string }>;
}

const DonutPayment: React.FC<DonutProps> = ({ data }) => {
  const total = data.reduce((a, d) => a + d.amount, 0) || 1;
  const r = 60;
  const cx = 80;
  const cy = 80;
  type Arc = { dPath: string; color: string; name: string; pct: number };
  type Acc = { value: number; list: Arc[] };
  const arcs = data.reduce<Acc>((acc, d) => {
    const start = (acc.value / total) * 2 * Math.PI - Math.PI / 2;
    const next = acc.value + d.amount;
    const end = (next / total) * 2 * Math.PI - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const dPath = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
    acc.list.push({ dPath, color: d.color, name: d.method, pct: d.pct });
    acc.value = next;
    return acc;
  }, { value: 0, list: [] }).list;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <svg viewBox="0 0 160 160" width="160" height="160" aria-label="Komposisi metode pembayaran">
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
            <span className="val">{a.pct.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface Props {
  line: Array<{ date: string; omzet: number }>;
  grouped: Array<{ name: string; omzet: number; trx: number }>;
  donut: Array<{ method: string; amount: number; pct: number; color: string }>;
}

const LaporanCharts: React.FC<Props> = ({ line, grouped, donut }) => (
  <div className="lp-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Tren Penjualan (Omzet)</h3>
        <span className="badge badge-info">{line.length} hari</span>
      </div>
      <LineTrend data={line} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Omzet vs Transaksi per Cabang</h3>
        <span className="badge badge-info">{grouped.length} cabang</span>
      </div>
      <GroupedBar data={grouped} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Komposisi Metode Pembayaran</h3>
        <span className="badge badge-info">{donut.length} metode</span>
      </div>
      <DonutPayment data={donut} />
    </div>
  </div>
);

export default LaporanCharts;
