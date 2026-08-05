import React from 'react';


interface LineProps { data: Array<{ day: number; baru: number }>; }

const LineGrowth: React.FC<LineProps> = ({ data }) => {
  const W = 480, H = 220;
  const PAD_L = 36, PAD_R = 12, PAD_T = 12, PAD_B = 28;
  const maxV = Math.max(1, ...data.map((d) => d.baru));
  const stepX = data.length > 1 ? (W - PAD_L - PAD_R) / (data.length - 1) : 0;
  const yAt = (v: number) => H - PAD_B - (v / maxV) * (H - PAD_T - PAD_B);
  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d.baru).toFixed(1)}`).join(' ');
  const area = `${line} L ${(PAD_L + (data.length - 1) * stepX).toFixed(1)} ${(H - PAD_B).toFixed(1)} L ${PAD_L} ${(H - PAD_B).toFixed(1)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <div className="pl-line">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tren pelanggan baru">
        <defs>
          <linearGradient id="pl-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((p) => {
          const y = yAt(maxV * p);
          return (
            <g key={p}>
              <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="var(--border-soft)" strokeWidth="1" />
              <text x={PAD_L - 6} y={y + 3} textAnchor="end" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>{Math.round(maxV * p)}</text>
            </g>
          );
        })}
        <path d={area} fill="url(#pl-area)" />
        <path d={line} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={PAD_L + i * stepX} cy={yAt(d.baru)} r="3" fill="#059669" />
            <title>{`H+${d.day}: ${d.baru} baru`}</title>
          </g>
        ))}
        {data.map((d, i) => {
          const step = Math.max(1, Math.floor(data.length / 8));
          if (i % step !== 0 && i !== data.length - 1) return null;
          return (
            <text key={`x${i}`} x={PAD_L + i * stepX} y={H - 8} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>
              {`H+${d.day}`}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

interface DonutProps { data: Array<{ tier: string; count: number; pct: number; color: string }>; }

const DonutTier: React.FC<DonutProps> = ({ data }) => {
  const total = data.reduce((a, d) => a + d.count, 0) || 1;
  const r = 60, cx = 80, cy = 80;
  type Arc = { dPath: string; color: string; tier: string; count: number; pct: number };
  type Acc = { value: number; list: Arc[] };
  const arcs = data.reduce<Acc>((acc, d) => {
    const start = (acc.value / total) * 2 * Math.PI - Math.PI / 2;
    const next = acc.value + d.count;
    const end = (next / total) * 2 * Math.PI - Math.PI / 2;
    const large = end - start > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end),   y2 = cy + r * Math.sin(end);
    const dPath = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
    acc.list.push({ dPath, color: d.color, tier: d.tier, count: d.count, pct: d.pct });
    acc.value = next;
    return acc;
  }, { value: 0, list: [] }).list;
  return (
    <div className="pl-donut-wrap">
      <svg className="pl-donut" viewBox="0 0 160 160" aria-label="Distribusi tier">
        <circle cx={cx} cy={cy} r={r} fill="var(--bg-soft)" />
        {arcs.map((a, i) => (
          <path key={i} d={a.dPath} fill="none" stroke={a.color} strokeWidth="22" />
        ))}
        <circle cx={cx} cy={cy} r={r - 14} fill="var(--bg-white)" />
        <text x={cx} y={cy - 2} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>Total</text>
        <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: 'var(--text-primary)', fontFamily: 'Inter' }}>
          {total} mbr
        </text>
      </svg>
      <div className="lp-pay-legend">
        {arcs.map((a) => (
          <div className="row" key={a.tier}>
            <span className="swatch" style={{ background: a.color }}></span>
            <span className="name" style={{ textTransform: 'uppercase' }}>{a.tier}</span>
            <span className="val">{a.count} ({a.pct.toFixed(0)}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface Props {
  growth: Array<{ day: number; baru: number }>;
  tier: Array<{ tier: string; count: number; pct: number; color: string }>;
}

const PelangganCharts: React.FC<Props> = ({ growth, tier }) => (
  <div className="pl-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Tren Pelanggan Baru</h3>
        <span className="badge badge-info">14 hari</span>
      </div>
      <LineGrowth data={growth} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Distribusi Tier</h3>
        <span className="badge badge-info">{tier.length} tier</span>
      </div>
      <DonutTier data={tier} />
    </div>
  </div>
);

export default PelangganCharts;
