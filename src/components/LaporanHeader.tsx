import React from 'react';
import type { LaporanRange } from '../lib/useLaporan';

interface Props {
  storeId: string;
  onStore: (id: string) => void;
  range: LaporanRange;
  onRange: (r: LaporanRange) => void;
  dateFrom: string;
  dateTo: string;
  onDateFrom: (d: string) => void;
  onDateTo: (d: string) => void;
  onExport: (kind: 'pdf' | 'excel') => void;
}

const RANGE_OPTS: Array<{ v: LaporanRange; l: string }> = [
  { v: 'today', l: 'Hari Ini' },
  { v: '7d',     l: '7 Hari' },
  { v: '30d',    l: '30 Hari' },
  { v: 'mtd',    l: 'Bulan Ini' },
  { v: 'custom', l: 'Custom' },
];

const LaporanHeader: React.FC<Props> = (p) => (
  <div className="lp-header" role="region" aria-label="Filter laporan">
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
      <select value={p.range} onChange={(e) => p.onRange(e.target.value as LaporanRange)} aria-label="Pilih Periode">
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
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => p.onExport('pdf')}>
        <i className="fas fa-file-pdf"></i> Export PDF
      </button>
      <button type="button" className="btn btn-primary btn-sm" onClick={() => p.onExport('excel')}>
        <i className="fas fa-file-excel"></i> Export Excel
      </button>
    </div>
  </div>
);

export default LaporanHeader;
