import React from 'react';
import type { Product } from '../lib/kasir.types';
import { formatIDR, classNames } from '../lib/format';

interface Props {
  products: Product[];
  page: number;
  pageSize: number;
  onPage: (n: number) => void;
  onAdd: (p: Product) => void;
}

export const ProductGrid: React.FC<Props> = ({ products, page, pageSize, onPage, onAdd }) => {
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = products.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <section className="kasir-products" aria-label="Daftar produk">
      <div className="section-header" style={{ marginBottom: 8 }}>
        <h3 className="section-title">Pilih Produk</h3>
        <span className="badge badge-info">{products.length} item</span>
      </div>

      <div className="product-grid-dense">
        {slice.map((p) => (
          <button
            key={p.id}
            type="button"
            className={classNames('product-card-dense', p.stock <= 0 && 'out')}
            disabled={p.stock <= 0}
            onClick={() => onAdd(p)}
            aria-label={`Tambah ${p.name} ke keranjang`}
          >
            <div className="pcd-badges">
              {p.promo && (
                <span className="promo-ribbon green">{p.promo.label}</span>
              )}
              {p.stock === 0 && <span className="status-pill out">Habis</span>}
              {p.stock > 0 && p.stock < 10 && <span className="status-pill low">Menipis</span>}
            </div>
            <div className="pcd-thumb" aria-hidden="true">
              <i className={`fas ${p.icon ?? 'fa-box'}`}></i>
            </div>
            <div className="pcd-info">
              <div className="pcd-name" title={p.name}>{p.name}</div>
              <div className="pcd-cat">{p.category}</div>
            </div>
            <div className="pcd-price">{formatIDR(p.price, { compact: true })}</div>
            <div className={classNames('pcd-stock', p.stock === 0 && 'out', p.stock > 0 && p.stock < 10 && 'low')}>
              <span>Stok</span>
              <strong>{p.stock}</strong>
            </div>
          </button>
        ))}
        {slice.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 24, color: 'var(--text-muted)', fontSize: 13 }}>
            <i className="fas fa-circle-exclamation" style={{ marginRight: 6 }}></i>
            Tidak ada produk yang cocok.
          </div>
        )}
      </div>

      <div className="grid-footer">
        <span>
          Menampilkan <strong>{(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, products.length)}</strong>
          {' '}dari <strong>{products.length}</strong>
        </span>
        <div className="pager" role="navigation" aria-label="Pagination">
          <button type="button" className="pg-btn" disabled={safePage <= 1} onClick={() => onPage(safePage - 1)} aria-label="Sebelumnya">
            <i className="fas fa-chevron-left"></i>
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((n) => n === 1 || n === totalPages || Math.abs(n - safePage) <= 1)
            .reduce<(number | '…')[]>((acc, n, i, arr) => {
              if (i > 0 && n - (arr[i - 1] as number) > 1) acc.push('…');
              acc.push(n);
              return acc;
            }, [])
            .map((n, i) => n === '…'
              ? <span key={`gap-${i}`} style={{ padding: '0 4px', color: 'var(--text-muted)' }}>…</span>
              : <button key={n} type="button" className={`pg-btn ${n === safePage ? 'active' : ''}`} onClick={() => onPage(n)}>{n}</button>
            )}
          <button type="button" className="pg-btn" disabled={safePage >= totalPages} onClick={() => onPage(safePage + 1)} aria-label="Berikutnya">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
