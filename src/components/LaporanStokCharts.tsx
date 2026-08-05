import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

interface LineProps {
  data: Array<{ date: string; masuk: number; keluar: number }>;
}

const LineTrend: React.FC<LineProps> = ({ data }) => {
  const W = 480, H = 220;
  const PAD_L = 36, PAD_R = 12, PAD_T = 12, PAD_B = 28;
  const maxV = Math.max(1, ...data.flatMap((d) => [d.masuk, d.keluar]));
  const stepX = data.length > 1 ? (W - PAD_L - PAD_R) / (data.length - 1) : 0;
  const yAt = (v: number) => H - PAD_B - (v / maxV) * (H - PAD_T - PAD_B);
  const pathMasuk  = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d.masuk).toFixed(1)}`).join(' ');
  const pathKeluar = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(PAD_L + i * stepX).toFixed(1)} ${yAt(d.keluar).toFixed(1)}`).join(' ');
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="ls-line">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tren mutasi stok">
        {ticks.map((p) => {
          const y = yAt(maxV * p);
          return (
            <g key={p}>
              <line x1={PAD_L} x2={W - PAD_R} y1={y} y2={y} stroke="var(--border-soft)" strokeWidth="1" />
              <text x={PAD_L - 6} y={y + 3} textAnchor="end" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>{Math.round(maxV * p)}</text>
            </g>
          );
        })}
        <path d={pathMasuk}  fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={pathKeluar} fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={PAD_L + i * stepX} cy={yAt(d.masuk)}  r="2.5" fill="#059669" />
            <circle cx={PAD_L + i * stepX} cy={yAt(d.keluar)} r="2.5" fill="#D97706" />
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
      <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-muted)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#059669', display: 'inline-block' }}></span>Masuk
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#D97706', display: 'inline-block' }}></span>Keluar
        </span>
      </div>
    </div>
  );
};

interface MvProps {
  fast: Array<{ p: { name: string }; score: number; sold: number }>;
  slow: Array<{ p: { name: string }; score: number; sold: number }>;
}

const FastSlow: React.FC<MvProps> = ({ fast, slow }) => {
  const maxScore = Math.max(1, ...fast.map((f) => f.score));
  return (
    <div className="ls-mv">
      {fast.slice(0, 4).map((f) => (
        <div className="ls-mv-row" key={`f-${f.p.name}`}>
          <span className="name">{f.p.name}<span className="badge badge-success" style={{ marginLeft: 4 }}>Fast</span></span>
          <div className="ls-mv-track"><span className="fast" style={{ width: `${(f.score / maxScore) * 100}%` }}>{Math.round(f.sold)}</span></div>
          <span className="value">{(f.score * 100).toFixed(0)}%</span>
        </div>
      ))}
      <div style={{ height: 1, background: 'var(--border-soft)', margin: '4px 0' }}></div>
      {slow.slice(0, 3).map((s) => (
        <div className="ls-mv-row" key={`s-${s.p.name}`}>
          <span className="name">{s.p.name}<span className="badge badge-warning" style={{ marginLeft: 4 }}>Slow</span></span>
          <div className="ls-mv-track"><span className="slow" style={{ width: `${(s.score / maxScore) * 100}%` }}>{Math.round(s.sold)}</span></div>
          <span className="value">{(s.score * 100).toFixed(0)}%</span>
        </div>
      ))}
    </div>
  );
};

interface DonutProps {
  data: Array<{ name: string; value: number; pct: number; color: string }>;
}

const DonutStore: React.FC<DonutProps> = ({ data }) => {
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
    <div className="ls-donut-wrap">
      <svg className="ls-donut" viewBox="0 0 160 160" aria-label="Distribusi nilai stok per cabang">
        <circle cx={cx} cy={cy} r={r} fill="var(--bg-soft)" />
        {arcs.map((a, i) => (
          <path key={i} d={a.dPath} fill="none" stroke={a.color} strokeWidth="22" />
        ))}
        <circle cx={cx} cy={cy} r={r - 14} fill="var(--bg-white)" />
        <text x={cx} y={cy - 2} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>Total Aset</text>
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
  line: Array<{ date: string; masuk: number; keluar: number }>;
  fast: Array<{ p: { name: string }; score: number; sold: number }>;
  slow: Array<{ p: { name: string }; score: number; sold: number }>;
  donut: Array<{ name: string; value: number; pct: number; color: string }>;
}

const LaporanStokCharts: React.FC<Props> = ({ line, fast, slow, donut }) => (
  <div className="ls-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Tren Mutasi Stok</h3>
        <span className="badge badge-info">{line.length} hari</span>
      </div>
      <LineTrend data={line} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Perputaran Stok</h3>
        <span className="badge badge-info">Fast vs Slow</span>
      </div>
      <FastSlow fast={fast} slow={slow} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Nilai Stok per Cabang</h3>
        <span className="badge badge-info">{donut.length} toko</span>
      </div>
      <DonutStore data={donut} />
    </div>
  </div>
);

export default LaporanStokCharts;
