import React from 'react';
import { PageLayout } from '../components/PageLayout';
import LaporanKeuanganHeader from '../components/LaporanKeuanganHeader';
import LaporanKeuanganKpi from '../components/LaporanKeuanganKpi';
import LaporanKeuanganCharts from '../components/LaporanKeuanganCharts';
import LaporanKeuanganTable from '../components/LaporanKeuanganTable';
import { useLaporanKeuangan } from '../lib/useLaporanKeuangan';

import type { PlRow } from '../components/LaporanKeuanganTable';
type Group = { key: 'income' | 'cogs' | 'opex' | 'net'; label: string; rows: PlRow[] };

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const LaporanKeuanganPage: React.FC = () => {
  const k = useLaporanKeuangan();

  const groups: Group[] = [
    { key: 'income', label: 'Pendapatan', rows: k.pl.income },
    { key: 'cogs',   label: 'Harga Pokok Penjualan (HPP)', rows: k.pl.cogs },
    { key: 'opex',   label: 'Beban Operasional', rows: k.pl.opex },
    { key: 'net',    label: 'Laba Bersih', rows: k.pl.net },
  ];

  return (
    <PageLayout
      title="Laporan Keuangan"
      subtitle="Laba rugi, cash flow, dan profitabilitas multi-cabang"
    >
      <LaporanKeuanganHeader
        storeId={k.filters.storeId}
        onStore={(v) => k.setF('storeId', v)}
        range={k.filters.range}
        onRange={(r) => k.applyRange(r)}
        dateFrom={k.filters.dateFrom}
        dateTo={k.filters.dateTo}
        onDateFrom={(d) => k.setF('dateFrom', d)}
        onDateTo={(d) => k.setF('dateTo', d)}
        onExport={() => noop('Export PDF/Excel')}
        onPrint={() => noop('Cetak laporan')}
      />

      <LaporanKeuanganKpi kpi={k.kpi} />
      <LaporanKeuanganCharts cashFlow={k.cashFlow} byStore={k.byStore} expense={k.expenseBreakdown} />

      <div className="card">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <h3 className="section-title">Tabel Laba Rugi (P&amp;L)</h3>
          <span className="text-muted" style={{ fontSize: 11 }}>% dihitung terhadap Total Pendapatan</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 100px 60px', gap: 8, padding: '4px 12px', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 600 }}>
          <span>Kategori Akun</span>
          <span style={{ textAlign: 'right' }}>Nominal (Rp)</span>
          <span style={{ textAlign: 'right' }}>%</span>
        </div>
        <LaporanKeuanganTable groups={groups} base={k.pl.base} />
      </div>
    </PageLayout>
  );
};

export default LaporanKeuanganPage;
