import React from 'react';
import { PageLayout } from '../components/PageLayout';

/**
 * Kasir Baru Page - Halaman transaksi kasir baru
 */
const KasirBaruPage: React.FC = () => {
  // Sample products
  const products = [
    { id: 1, name: 'Kopi Luwak', price: 45000, stock: 50, category: 'Kopi' },
    { id: 2, name: 'Kopi Robusta', price: 35000, stock: 100, category: 'Kopi' },
    { id: 3, name: 'Kopi Arabika', price: 40000, stock: 75, category: 'Kopi' },
    { id: 4, name: 'Teh Hijau', price: 25000, stock: 80, category: 'Teh' },
    { id: 5, name: 'Kopi Susu', price: 30000, stock: 60, category: 'Minuman' },
    { id: 6, name: 'Teh Melati', price: 22000, stock: 45, category: 'Teh' },
  ];

  const categories = ['Semua', 'Kopi', 'Teh', 'Minuman'];

  return (
    <PageLayout title="Kasir Baru" subtitle="Mulai transaksi baru">
      <div className="charts-grid">
        {/* Product List */}
        <section className="chart-section">
          <div className="section-header">
            <h2 className="section-title">Pilih Produk</h2>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button key={cat} className="btn btn-sm btn-secondary">{cat}</button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <button key={product.id} className="product-card">
                <div className="product-card-icon bg-blue-100">
                  <i className="fas fa-coffee text-blue-600"></i>
                </div>
                <div className="product-card-info">
                  <span className="product-card-name">{product.name}</span>
                  <span className="product-card-category">{product.category}</span>
                </div>
                <div className="product-card-price">Rp {product.price.toLocaleString('id-ID')}</div>
                <div className="product-card-stock">Stok: {product.stock}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Cart */}
        <section className="chart-section">
          <div className="section-header">
            <h2 className="section-title">Keranjang</h2>
            <button className="btn-link text-red-500">Clear</button>
          </div>
          <div className="cart-empty">
            <i className="fas fa-shopping-cart text-slate-300 text-4xl mb-3"></i>
            <p className="text-slate-500">Keranjang kosong</p>
            <p className="text-slate-400 text-sm">Pilih produk untuk memulai</p>
          </div>
          <div className="cart-summary">
            <div className="cart-row">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-medium">Rp 0</span>
            </div>
            <div className="cart-row">
              <span className="text-slate-600">Pajak (10%)</span>
              <span className="font-medium">Rp 0</span>
            </div>
            <div className="cart-row cart-total">
              <span>Total</span>
              <span>Rp 0</span>
            </div>
            <button className="btn btn-primary w-full mt-4">
              <i className="fas fa-credit-card mr-2"></i> Bayar
            </button>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default KasirBaruPage;
