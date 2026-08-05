import React from 'react';

interface BarProps {
  data: Array<[string, number]>;
}

const Bar: React.FC<BarProps> = ({ data }) => {
  const max = Math.max(1, ...data.map(([, n]) => n));
  return (
    <div>
      {data.map(([store, qty]) => (
        <div className="ms-bar-row" key={store}>
          <span className="name">{store}</span>
          <div className="rt-bar-track">
            <div className="rt-bar-fill" style={{ width: `${Math.max(4, (qty / max) * 100)}%` }}></div>
          </div>
          <span className="value">{qty}</span>
        </div>
      ))}
    </div>
  );
};

interface LineProps {
  data: Array<{ day: number; masuk: number; keluar: number }>;
}

const Line: React.FC<LineProps> = ({ data }) => {
  const W = 360;
  const H = 180;
  const PAD = 24;
  const maxV = Math.max(1, ...data.flatMap((d) => [d.masuk, d.keluar]));
  const stepX = (W - PAD * 2) / Math.max(1, data.length - 1);

  const buildPath = (key: 'masuk' | 'keluar') =>
    data
      .map((d, i) => {
        const x = PAD + i * stepX;
        const y = H - PAD - (d[key] / maxV) * (H - PAD * 2);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="ms-line">
      <svg className="ms-line-chart" viewBox={`0 0 ${W} ${H}`} aria-label="Stok masuk vs keluar">
        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const y = H - PAD - p * (H - PAD * 2);
          return <line key={p} x1={PAD} x2={W - PAD} y1={y} y2={y} stroke="var(--border-soft)" strokeWidth="1" />;
        })}
        {/* masuk line (green) */}
        <path d={buildPath('masuk')} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* keluar line (orange) */}
        <path d={buildPath('keluar')} fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" />
        {/* dots */}
        {data.map((d, i) => {
          const x = PAD + i * stepX;
          const yM = H - PAD - (d.masuk / maxV) * (H - PAD * 2);
          const yK = H - PAD - (d.keluar / maxV) * (H - PAD * 2);
          return (
            <g key={i}>
              <circle cx={x} cy={yM} r="2.5" fill="#059669" />
              <circle cx={x} cy={yK} r="2.5" fill="#D97706" />
            </g>
          );
        })}
        {/* x labels */}
        {data.map((d, i) => {
          if (i % 3 !== 0 && i !== data.length - 1) return null;
          const x = PAD + i * stepX;
          return (
            <text key={i} x={x} y={H - 6} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--text-muted)', fontFamily: 'Inter' }}>
              {`H+${d.day}`}
            </text>
          );
        })}
      </svg>
      <div className="ms-line-legend">
        <span className="item"><span className="swatch" style={{ background: '#059669' }}></span> Masuk</span>
        <span className="item"><span className="swatch" style={{ background: '#D97706' }}></span> Keluar</span>
      </div>
    </div>
  );
};

interface Props {
  byStore: Array<[string, number]>;
  inOut: Array<{ day: number; masuk: number; keluar: number }>;
}

const ManageStokCharts: React.FC<Props> = ({ byStore, inOut }) => (
  <div className="ms-charts">
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Stok per Cabang</h3>
        <span className="badge badge-info">{byStore.length} toko</span>
      </div>
      <Bar data={byStore} />
    </div>
    <div className="card">
      <div className="section-header" style={{ marginBottom: 6 }}>
        <h3 className="section-title">Stok Masuk vs Keluar</h3>
        <span className="badge badge-info">14 hari</span>
      </div>
      <Line data={inOut} />
    </div>
  </div>
);

export default ManageStokCharts;
