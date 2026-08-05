import React from 'react';
import { PageLayout } from '../components/PageLayout';
import KategoriHeader from '../components/KategoriHeader';
import KategoriKpi from '../components/KategoriKpi';
import KategoriCharts from '../components/KategoriCharts';
import KategoriFilters from '../components/KategoriFilters';
import KategoriTable from '../components/KategoriTable';
import { useKategori } from '../lib/useKategori';
import { mockStores } from '../lib/mockKategori';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const KategoriPage: React.FC = () => {
  const k = useKategori();

  return (
    <PageLayout
      title="Kategori Produk"
      subtitle="Pengelompokan produk, scope cabang, dan analitik penjualan"
    >
      <KategoriHeader
        storeId={k.filters.storeId}
        onStore={(v) => k.setF('storeId', v)}
        onAdd={() => noop('Tambah Kategori')}
        onExport={() => noop('Export CSV')}
      />

      <KategoriKpi summary={k.summary} />
      <KategoriCharts
        donut={k.donutData}
        stacked={k.stackedData}
        storeColors={k.storeColors}
        storeNames={mockStores.map((s) => s.name)}
      />
      <KategoriFilters filters={k.filters} onChange={k.setF} onReset={k.reset} />

      <KategoriTable
        rows={k.visibleRows}
        expanded={k.expanded}
        onToggleExpand={k.toggleExpand}
        selected={k.selected}
        onToggleOne={k.toggleOne}
        onToggleAll={k.toggleAllRoots}
        onToggleStatus={(c) => noop(`Toggle ${c.name}`)}
        onEdit={(c) => noop(`Edit ${c.name}`)}
        onDelete={(c) => noop(`Hapus ${c.name}`)}
        onAssign={(c) => noop(`Assign store untuk ${c.name}`)}
      />
    </PageLayout>
  );
};

export default KategoriPage;
