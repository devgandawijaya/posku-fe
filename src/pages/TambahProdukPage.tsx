import React from 'react';
import { PageLayout } from '../components/PageLayout';

/**
 * Tambah Produk Page
 */
const TambahProdukPage: React.FC = () => {
  return (
    <PageLayout 
      title="Tambah Produk" 
      subtitle="Tambah produk baru ke inventori"
    >
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Form Tambah Produk</h2>
        </div>
        <form className="form-container">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Nama Produk</label>
              <input type="text" className="form-input" placeholder="Masukkan nama produk" />
            </div>
            <div className="form-group">
              <label className="form-label">Kategori</label>
              <select className="form-input">
                <option>Pilih kategori</option>
                <option>Kopi</option>
                <option>Teh</option>
                <option>Minuman</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Harga</label>
              <input type="number" className="form-input" placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Stok</label>
              <input type="number" className="form-input" placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Satuan</label>
              <select className="form-input">
                <option>Pilih satuan</option>
                <option>Pcs</option>
                <option>Kg</option>
                <option>Pack</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input">
                <option>Aktif</option>
                <option>Nonaktif</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Deskripsi</label>
            <textarea className="form-input" rows={3} placeholder="Deskripsi produk..."></textarea>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              <i className="fas fa-save"></i> Simpan
            </button>
            <button type="button" className="btn btn-secondary">Batal</button>
          </div>
        </form>
      </section>
    </PageLayout>
  );
};

export default TambahProdukPage;
