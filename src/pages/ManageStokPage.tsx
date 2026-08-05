import React from 'react';
import { PageLayout } from '../components/PageLayout';
import ManageStokHeader from '../components/ManageStokHeader';
import ManageStokKpi from '../components/ManageStokKpi';
import ManageStokCharts from '../components/ManageStokCharts';
import ManageStokFilters from '../components/ManageStokFilters';
import ManageStokTable from '../components/ManageStokTable';
import { useManageStok } from '../lib/useManageStok';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const ManageStokPage: React.FC = () => {
  const s = useManageStok();

  return (
    <PageLayout
      title="Manage Stok"
      subtitle="Monitoring & kontrol inventori multi-cabang"
    >
      <ManageStokHeader
        storeId={s.storeId}
        onStore={s.setStoreId}
        onRestok={() => noop('Restok (bulk)')}
        onTransfer={() => noop('Transfer Stok (bulk)')}
        onOpname={() => noop('Stock Opname')}
      />

      <ManageStokKpi kpi={s.kpi} />
      <ManageStokCharts byStore={s.byStore} inOut={s.inOutData} />
      <ManageStokFilters filters={s.filters} onChange={s.setF} onReset={s.reset} />

      <ManageStokTable
        rows={s.filtered}
        selected={s.selected}
        onToggleOne={s.toggleOne}
        onToggleAll={s.toggleAll}
        onRestok={(p) => noop(`Restok ${p.name}`)}
        onTransfer={(p) => noop(`Transfer ${p.name}`)}
        onLog={(p) => noop(`Log ${p.name}`)}
      />
    </PageLayout>
  );
};

export default ManageStokPage;
