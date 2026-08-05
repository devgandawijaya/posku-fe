import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { ProductFiltersBar } from '../components/ProductFiltersBar';
import { ProductTable } from '../components/ProductTable';
import { ProductForm } from '../components/ProductForm';
import { ProductDetailDrawer } from '../components/ProductDetailDrawer';
import { useProductCatalog } from '../lib/useProductCatalog';
import type { Product } from '../lib/product.types';

type View = 'list' | 'form';

const TambahProdukPage: React.FC = () => {
  const cat = useProductCatalog();
  const [view, setView] = useState<View>('list');
  const [editing, setEditing] = useState<Product | null>(null);
  const [detail, setDetail] = useState<Product | null>(null);

  const goCreate = () => { setEditing(null); setView('form'); };
  const goEdit   = (p: Product) => { setEditing(p); setView('form'); setDetail(null); };
  const goList   = () => { setEditing(null); setView('list'); };

  const onSubmit = (data: Omit<Product, 'id' | 'createdAt'>) => {
    alert(`Produk "${data.name}" disimpan (mock).`);
    goList();
  };
  const onDelete = (p: Product) => {
    alert(`Produk ${p.name} dihapus (mock).`);
  };

  return (
    <PageLayout
      title="Manajemen Produk"
      subtitle="Daftar produk, tambah / edit, dan detail inventori"
      actions={
        view === 'list' ? (
          <button className="btn btn-primary btn-sm" onClick={goCreate}>
            <i className="fas fa-plus"></i> Tambah Produk
          </button>
        ) : (
          <button className="btn btn-secondary btn-sm" onClick={goList}>
            <i className="fas fa-arrow-left"></i> Kembali ke Daftar
          </button>
        )
      }
    >
      <div className="pd-tabs" role="tablist">
        <button className={`pd-tab ${view === 'list' ? 'active' : ''}`} onClick={goList} role="tab" aria-selected={view === 'list'}>
          <i className="fas fa-list"></i> Daftar Produk
        </button>
        <button className={`pd-tab ${view === 'form' ? 'active' : ''}`} onClick={goCreate} role="tab" aria-selected={view === 'form'}>
          <i className="fas fa-plus-circle"></i> {editing ? 'Edit Produk' : 'Tambah Produk'}
        </button>
      </div>

      {view === 'list' ? (
        <>
          <ProductFiltersBar
            filters={cat.filters}
            onChange={cat.setF}
            onReset={cat.reset}
            onCreate={goCreate}
          />
          <ProductTable
            rows={cat.slice}
            page={cat.page}
            totalPages={cat.totalPages}
            pageSize={cat.pageSize}
            onPage={cat.setPage}
            onOpen={setDetail}
            onEdit={goEdit}
            onDelete={onDelete}
          />
        </>
      ) : (
        <ProductForm key={editing?.id ?? "new"} initial={editing} onSubmit={onSubmit} onCancel={goList} />
      )}

      <ProductDetailDrawer
        open={!!detail}
        onClose={() => setDetail(null)}
        product={detail}
        onEdit={goEdit}
      />
    </PageLayout>
  );
};

export default TambahProdukPage;
