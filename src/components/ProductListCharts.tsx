import React from 'react';
import { formatIDR } from '../lib/format';

interface Props {
  byStore: Array<[string, number]>;
  topSellers: Array<{ p: { name: string; category: string; price: number }; sold: number; revenue: number }>;
}

export const ProductListCharts: React.FC<Props> = ({ byStore, topSellers }) => {
  const max = Math.max(1, ...byStore.map(([, n]) => n));
  return (
    <div className="dp-charts">
      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">Distribusi Stok per Toko</h3>
          <span className="badge badge-info">{byStore.length} toko</span>
        </div>
        {byStore.map(([store, qty]) => (
          <div className="dp-bar-row" key={store}>
            <span className="name">{store}</span>
            <div className="rt-bar-track">
              <div className="rt-bar-fill" style={{ width: `${Math.max(4, (qty / max) * 100)}%` }}></div>
            </div>
            <span className="value">{qty}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <h3 className="section-title">Top 5 Produk Terlaris</h3>
          <span className="badge badge-success">12 bln</span>
        </div>
        {topSellers.map((t, i) => (
          <div className="dp-top-row" key={t.p.name}>
            <span className="rank">{i + 1}</span>
            <div>
              <div className="name">{t.p.name}</div>
              <div className="meta">{t.p.category} · {t.sold} unit</div>
            </div>
            <span className="amt">{formatIDR(t.revenue, { compact: true })}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListCharts;
