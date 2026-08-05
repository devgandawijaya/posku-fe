import React from 'react';
import { PageLayout } from '../components/PageLayout';
import LaporanStokHeader from '../components/LaporanStokHeader';
import LaporanStokFilters from '../components/LaporanStokFilters';
import LaporanStokKpi from '../components/LaporanStokKpi';
import LaporanStokCharts from '../components/LaporanStokCharts';
import LaporanStokTable from '../components/LaporanStokTable';
import { useLaporanStok } from '../lib/useLaporanStok';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const LaporanStokPage: React.FC = () => {
  const s = useLaporanStok();

  return (
    <PageLayout
      title="Laporan Stok"
      subtitle="Mutasi, perputaran, dan nilai aset multi-cabang"
    >
      <LaporanStokHeader
        storeId={s.filters.storeId}
        onStore={(v) => s.setF('storeId', v)}
        range={s.filters.range}
        onRange={(r) => s.applyRange(r)}
        dateFrom={s.filters.dateFrom}
        dateTo={s.filters.dateTo}
        onDateFrom={(d) => s.setF('dateFrom', d)}
        onDateTo={(d) => s.setF('dateTo', d)}
        onExport={(kind) => noop(`Export ${kind.toUpperCase()}`)}
      />

      <LaporanStokKpi kpi={s.kpi} />
      <LaporanStokCharts line={s.lineSeries} fast={s.topFast} slow={s.topSlow} donut={s.donutByStore} />
      <LaporanStokFilters filters={s.filters} onChange={s.setF} onReset={s.reset} />

      <LaporanStokTable rows={s.filteredRows} />
    </PageLayout>
  );
};

export default LaporanStokPage;
