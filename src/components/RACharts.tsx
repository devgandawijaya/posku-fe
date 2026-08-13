import React from 'react';
import { formatNumber } from '../lib/format';

// === Horizontal bar ===
const HBar: React.FC<{ data: Array<{ name: string; value: number; max?: number }> }> = ({ data }) => {
  if (data.length === 0) {
    return <div className="ot-empty"><i className="fas fa-chart-bar"></i><span>Belum ada data</span></div>;
  }
  const maxV = Math.max(1, ...data.map((d) => d.max ?? d.value));
  return (
    <div className="ot-hbar">
      {data.map((d) => {
        const pct = (d.value / maxV) * 100;
        return (
          <div className="row" key={d.name}>
            <div className="label" title={d.name}>{d.name}</div>
            <div className="track">
              <div className="fill" style={{ width: `${pct.toFixed(1)}%` }} />
            </div>
            <div className="val">{formatNumber(d.value)}</div>
          </div>
        );
      })}
    </div>
  );
};

// === Stacked horizontal bar (granted vs sisa) ===
const StackedPerm: React.FC<{ data: Array<{ name: string; granted: number; total: number; pct: number }> }> = ({ data }) => {
  if (data.length === 0) {
    return <div className="ot-empty"><i className="fas fa-chart-bar"></i><span>Belum ada data</span></div>;
  }
  return (
    <div className="ot-hbar">
      {data.map((d) => (
        <div className="row" key={d.name}>
          <div className="label" title={d.name}>{d.name}</div>
          <div className="track">
            <div className="fill" style={{ width: `${d.pct.toFixed(1)}%`, background: d.pct >= 75 ? '#059669' : d.pct >= 40 ? '#F59E0B' : '#94A3B8' }} />
          </div>
          <div className="val">{d.granted}/{d.total} ({d.pct.toFixed(0)}%)</div>
        </div>
      ))}
    </div>
  );
};

// === Donut ===
const Donut: React.FC<{ data: Array<{ label: string; value: number; color: string }> }> = ({ data }) => {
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
    <div className="ot-donut-wrap">
      <svg className="ot-donut" viewBox="0 0 160 160" aria-label="Distribusi">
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
  );
};

interface Props {
  userByRole: Array<{ name: string; count: number }>;
  userByStore: Array<{ name: string; count: number }>;
  permDist: Array<{ name: string; granted: number; total: number; pct: number }>;
  roleStatusDist: Array<{ label: string; value: number; color: string }>;
}

const RACharts: React.FC<Props> = (p) => (
  <div className="ot-charts">
    <div className="ot-row two">
      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">User per Role</h3>
          <span className="badge badge-info">{p.userByRole.length} role</span>
        </div>
        <HBar data={p.userByRole.map((d) => ({ name: d.name, value: d.count }))} />
      </div>
      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">User per Outlet</h3>
          <span className="badge badge-info">{p.userByStore.length} outlet</span>
        </div>
        <HBar data={p.userByStore.map((d) => ({ name: d.name, value: d.count }))} />
      </div>
    </div>
    <div className="ot-row two">
      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">Distribusi Permission</h3>
          <span className="badge badge-info">role aktif</span>
        </div>
        <StackedPerm data={p.permDist} />
      </div>
      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">Status Role</h3>
          <span className="badge badge-info">Aktif vs Nonaktif</span>
        </div>
        <Donut data={p.roleStatusDist} />
      </div>
    </div>
  </div>
);

export default RACharts;
