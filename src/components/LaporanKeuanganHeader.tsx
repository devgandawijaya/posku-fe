import React from 'react';
import type { LkRange } from '../lib/useLaporanKeuangan';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  range: LkRange;
  onRange: (r: LkRange) => void;
  dateFrom: string;
  dateTo: string;
  onDateFrom: (d: string) => void;
  onDateTo: (d: string) => void;
  onExport: () => void;
  onPrint: () => void;
}

const RANGE_OPTS: Array<{ v: LkRange; l: string }> = [
  { v: 'today', l: 'Hari Ini' },
  { v: '7d',     l: '7 Hari' },
  { v: '30d',    l: '30 Hari' },
  { v: 'mtd',    l: 'Bulan Ini' },
  { v: 'custom', l: 'Custom' },
];

const LaporanKeuanganHeader: React.FC<Props> = (p) => (
  <div className="lk-header" role="region" aria-label="Filter laporan keuangan">
    <div className="field">
      <span className="lbl">Cabang</span>
      <select value={p.storeId} onChange={(e) => p.onStore(e.target.value)} aria-label="Pilih Cabang">
        <option value="all">All Stores</option>
        <option value="t1">Toko Pusat</option>
        <option value="t2">Cabang Utara</option>
        <option value="t3">Cabang Selatan</option>
        <option value="t4">Cabang Barat</option>
      </select>
    </div>
    <div className="field">
      <span className="lbl">Periode</span>
      <select value={p.range} onChange={(e) => p.onRange(e.target.value as LkRange)} aria-label="Periode">
        {RANGE_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
    <div className="field">
      <span className="lbl">Dari</span>
      <input type="date" value={p.dateFrom} onChange={(e) => p.onDateFrom(e.target.value)} aria-label="Dari tanggal" />
    </div>
    <div className="field">
      <span className="lbl">Sampai</span>
      <input type="date" value={p.dateTo} onChange={(e) => p.onDateTo(e.target.value)} aria-label="Sampai tanggal" />
    </div>
    <div className="actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={p.onPrint}>
        <i className="fas fa-print"></i> Cetak
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={p.onExport}>
        <i className="fas fa-file-export"></i> Export
      </button>
    </div>
  </div>
);

export default LaporanKeuanganHeader;
