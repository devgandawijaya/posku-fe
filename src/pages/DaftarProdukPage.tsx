import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { ProductListHeader } from '../components/ProductListHeader';
import { ProductListKpi } from '../components/ProductListKpi';
import { ProductListCharts } from '../components/ProductListCharts';
import { ProductListFilters } from '../components/ProductListFilters';
import { ProductListBulk } from '../components/ProductListBulk';
import { ProductListTable } from '../components/ProductListTable';
import { useProductList } from '../lib/useProductList';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const DaftarProdukPage: React.FC = () => {
  const l = useProductList();

  return (
    <PageLayout
      title="Daftar Produk"
      subtitle="Inventori multi-toko dengan distribusi dan kontrol stok"
    >
      <ProductListHeader
        storeId={l.filters.storeId}
        onStore={(v) => l.setF('storeId', v)}
        onAdd={() => noop('Tambah Produk')}
        onImport={() => noop('Import CSV')}
        onExport={() => noop('Export CSV')}
        onTransfer={() => noop('Transfer Stok (bulk)')}
      />

      <ProductListKpi kpi={l.kpi} />
      <ProductListCharts byStore={l.byStore} topSellers={l.topSellers} />
      <ProductListFilters filters={l.filters} onChange={l.setF} onReset={l.reset} />

      <ProductListBulk
        count={l.selected.size}
        onClear={l.clearSelection}
        onTransfer={() => { noop(`Transfer ${l.selected.size} produk`); l.clearSelection(); }}
        onDelete={() => { noop(`Hapus ${l.selected.size} produk`); l.clearSelection(); }}
        onActivate={() => { noop(`Aktifkan ${l.selected.size} produk`); l.clearSelection(); }}
        onDeactivate={() => { noop(`Nonaktifkan ${l.selected.size} produk`); l.clearSelection(); }}
      />

      <ProductListTable
        rows={l.slice}
        page={l.page}
        totalPages={l.totalPages}
        pageSize={l.pageSize}
        onPage={l.setPage}
        selected={l.selected}
        onToggleOne={l.toggleOne}
        onToggleAll={l.toggleAll}
        onEdit={(p) => noop(`Edit ${p.name}`)}
        onDelete={(p) => noop(`Hapus ${p.name}`)}
        onTransfer={(p) => noop(`Transfer ${p.name}`)}
        onLog={(p) => noop(`Log stok ${p.name}`)}
      />
    </PageLayout>
  );
};

export default DaftarProdukPage;
