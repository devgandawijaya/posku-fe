import React from 'react';
import { PageLayout } from '../components/PageLayout';
import LaporanHeader from '../components/LaporanHeader';
import LaporanKpi from '../components/LaporanKpi';
import LaporanCharts from '../components/LaporanCharts';
import LaporanFilters from '../components/LaporanFilters';
import LaporanTable from '../components/LaporanTable';
import { useLaporan } from '../lib/useLaporan';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const LaporanPenjualanPage: React.FC = () => {
  const l = useLaporan();

  return (
    <PageLayout
      title="Laporan Penjualan"
      subtitle="Analisis performa penjualan multi-cabang"
    >
      <LaporanHeader
        storeId={l.filters.storeId}
        onStore={(v) => l.setF('storeId', v)}
        range={l.filters.range}
        onRange={(r) => l.applyRange(r)}
        dateFrom={l.filters.dateFrom}
        dateTo={l.filters.dateTo}
        onDateFrom={(d) => l.setF('dateFrom', d)}
        onDateTo={(d) => l.setF('dateTo', d)}
        onExport={(kind) => noop(`Export ${kind.toUpperCase()}`)}
      />

      <LaporanKpi kpi={l.kpi} />
      <LaporanCharts line={l.lineSeries} grouped={l.groupedByStore} donut={l.donutByPayment} />
      <LaporanFilters filters={l.filters} onChange={l.setF} onReset={l.reset} />

      <LaporanTable
        rows={l.filtered}
        onDetail={(t) => noop(`Detail ${t.invoiceNo}`)}
        onPrint={(t) => noop(`Print ${t.invoiceNo}`)}
      />
    </PageLayout>
  );
};

export default LaporanPenjualanPage;
