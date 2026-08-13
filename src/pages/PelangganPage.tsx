import React from 'react';
import { PageLayout } from '../components/PageLayout';
import PelangganHeader from '../components/PelangganHeader';
import PelangganKpi from '../components/PelangganKpi';
import PelangganCharts from '../components/PelangganCharts';
import PelangganTable from '../components/PelangganTable';
import { usePelanggan } from '../lib/usePelanggan';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const PelangganPage: React.FC = () => {
  const p = usePelanggan();
  const storeName = (id: string) => p.stores.find((s) => s.id === id)?.name ?? id;

  return (
    <PageLayout
      title="Pelanggan"
      subtitle="CRM multi-cabang, tier, dan loyalty point"
    >
      <PelangganHeader
        storeId={p.storeId}
        onStore={p.setBranch}
        q={p.q}
        onQ={p.setSearch}
        onAdd={() => noop('Tambah Pelanggan')}
        onExport={() => noop('Export CSV')}
        onBroadcast={() => noop('Broadcast Promo')}
        stores={p.stores}
      />

      <PelangganKpi kpi={p.kpi} />
      <PelangganCharts growth={p.growthSeries} tier={p.tierDist} />

      <PelangganTable
        rows={p.slice}
        page={p.page}
        totalPages={p.totalPages}
        pageSize={p.pageSize}
        onPage={p.setPage}
        selected={p.selected}
        onToggleOne={p.toggleOne}
        onToggleAll={p.toggleAll}
        onDetail={(c) => noop(`Detail ${c.name}`)}
        onEdit={(c) => noop(`Edit ${c.name}`)}
        onDelete={(c) => noop(`Hapus ${c.name}`)}
        storeName={storeName}
      />
    </PageLayout>
  );
};

export default PelangganPage;
