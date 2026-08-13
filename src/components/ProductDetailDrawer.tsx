import React, { useState } from 'react';
import type { Product } from '../lib/product.types';
import { getStockByStore, getStockMovements, getPriceHistory, getSalesHistory } from '../lib/mockProducts';
import { formatIDR, formatNumber, formatDate, classNames } from '../lib/format';

interface Props {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  onEdit: (p: Product) => void;
}

type Tab = 'stock' | 'price' | 'sales';

export const ProductDetailDrawer: React.FC<Props> = ({ open, onClose, product, onEdit }) => {
  const [tab, setTab] = useState<Tab>('stock');

  if (!product) {
    return (
      <>
        <div className={classNames('tx-drawer-backdrop', open && 'open')} onClick={onClose}></div>
        <aside className={classNames('tx-drawer', open && 'open')} aria-label="Detail produk">
          <div style={{ padding: 24, color: 'var(--text-muted)', textAlign: 'center' }}>Pilih produk untuk melihat detail.</div>
        </aside>
      </>
    );
  }

  const stockByStore = getStockByStore(product);
  const movements = getStockMovements(product);
  const prices = getPriceHistory(product);
  const sales = getSalesHistory(product);
  const totalSold = sales.reduce((a, s) => a + s.qty, 0);
  const totalRevenue = sales.reduce((a, s) => a + s.revenue, 0);
  const maxSales = Math.max(1, ...sales.map((s) => s.qty));

  return (
    <>
      <div className={classNames('tx-drawer-backdrop', open && 'open')} onClick={onClose}></div>
      <aside className={classNames('tx-drawer', open && 'open')} aria-label="Detail produk">
        <div className="tx-drawer-head">
          <div>
            <div className="id">{product.name}</div>
            <div className="meta">{product.sku} - {product.category} - {product.unit}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
              <span className={`badge ${product.status === 'active' ? 'badge-success' : ''}`} style={product.status === 'inactive' ? { background: 'var(--bg-soft)', color: 'var(--text-muted)' } : {}}>
                {product.status === 'active' ? 'Aktif' : 'Nonaktif'}
              </span>
              <span className="badge badge-info" style={{ fontFamily: 'monospace' }}>{product.barcode}</span>
            </div>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Tutup"><i className="fas fa-xmark"></i></button>
        </div>

        <div className="tx-drawer-body">
          <section>
            <h4 className="tx-section-title">Informasi Inti</h4>
            <div className="pd-detail-grid">
              <div className="pd-info-block"><div className="lbl">Harga Jual</div><div className="val">{formatIDR(product.price)}</div></div>
              <div className="pd-info-block"><div className="lbl">Harga Modal</div><div className="val">{formatIDR(product.cost)}</div></div>
              <div className="pd-info-block"><div className="lbl">Margin</div><div className="val">{product.price ? `${(((product.price - product.cost) / product.price) * 100).toFixed(1)}%` : '-'}</div></div>
              <div className="pd-info-block"><div className="lbl">Stok Total</div><div className="val">{formatNumber(product.stock)} {product.unit}</div></div>
              <div className="pd-info-block"><div className="lbl">Total Terjual</div><div className="val">{formatNumber(totalSold)} {product.unit}</div></div>
              <div className="pd-info-block"><div className="lbl">Pendapatan</div><div className="val">{formatIDR(totalRevenue, { compact: true })}</div></div>
            </div>
          </section>

          <section>
            <div className="pd-tabs-mini" role="tablist">
              <button className={classNames('pd-tab-mini', tab === 'stock' && 'active')} onClick={() => setTab('stock')} role="tab" aria-selected={tab === 'stock'}>
                <i className="fas fa-boxes"></i> Stok per Toko
              </button>
              <button className={classNames('pd-tab-mini', tab === 'price' && 'active')} onClick={() => setTab('price')} role="tab" aria-selected={tab === 'price'}>
                <i className="fas fa-tag"></i> Riwayat Harga
              </button>
              <button className={classNames('pd-tab-mini', tab === 'sales' && 'active')} onClick={() => setTab('sales')} role="tab" aria-selected={tab === 'sales'}>
                <i className="fas fa-chart-line"></i> Histori Penjualan
              </button>
            </div>

            {tab === 'stock' && (
              <div>
                <h4 className="tx-section-title" style={{ marginTop: 4 }}>Distribusi Stok</h4>
                {stockByStore.map((s) => (
                  <div className="pd-store-row" key={s.storeId}>
                    <span className="name"><i className="fas fa-store" style={{ marginRight: 6, color: 'var(--primary)' }}></i>{s.storeName}</span>
                    <span className="qty">{formatNumber(s.qty)} {product.unit}</span>
                  </div>
                ))}
                <h4 className="tx-section-title" style={{ marginTop: 16 }}>Pergerakan Stok Terakhir</h4>
                {movements.map((m, i) => (
                  <div className="pd-history-row" key={i}>
                    <div>
                      <div><strong>{m.reason.toUpperCase()}</strong> - {m.store}</div>
                      <div className="when">{formatDate(m.date)} - {new Date(m.date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} - {m.ref}</div>
                    </div>
                    <div className={m.delta >= 0 ? 'delta-positive' : 'delta-negative'} style={{ alignSelf: 'center' }}>
                      {m.delta >= 0 ? '+' : ''}{m.delta}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'price' && (
              <div>
                {prices.map((p, i) => (
                  <div className="pd-history-row" key={i}>
                    <div>
                      <div><strong>{formatIDR(p.newPrice)}</strong></div>
                      <div className="when">{formatDate(p.date)} - diubah oleh {p.by}</div>
                    </div>
                    <div style={{ alignSelf: 'center', color: p.newPrice > p.oldPrice ? 'var(--success)' : 'var(--danger)', fontWeight: 700, fontSize: 12 }}>
                      {((p.newPrice - p.oldPrice) / p.oldPrice * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'sales' && (
              <div>
                <div className="pd-spark" aria-hidden="true">
                  {sales.map((s, i) => (
                    <span key={i} style={{ height: `${(s.qty / maxSales) * 100}%` }} title={`${s.qty} unit`}></span>
                  ))}
                </div>
                {sales.map((s, i) => (
                  <div className="pd-history-row" key={i}>
                    <div>
                      <div><strong>{formatNumber(s.qty)} {product.unit}</strong></div>
                      <div className="when">{formatDate(s.date)}</div>
                    </div>
                    <div style={{ alignSelf: 'center', fontWeight: 700, fontSize: 12, color: 'var(--text-primary)' }}>
                      {formatIDR(s.revenue)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="tx-drawer-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => alert('Cetak label barcode (mock)')}>
            <i className="fas fa-barcode"></i> Cetak Label
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onEdit(product)}>
            <i className="fas fa-edit"></i> Edit Produk
          </button>
        </div>
      </aside>
    </>
  );
};

export default ProductDetailDrawer;
