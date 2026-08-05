import React from 'react';
import { formatIDR, formatNumber } from '../lib/format';

interface Props {
  kpi: { masuk: number; keluar: number; sisa: number; assetValue: number; transfer: number };
}

const LaporanStokKpi: React.FC<Props> = ({ kpi }) => (
  <div className="ls-kpi">
    <div className="summary-card kpi-card tone-profit">
      <div className="summary-card-header">
        <div className="summary-icon bg-green"><i className="fas fa-arrow-down"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+12%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.masuk)}</h3>
        <p className="summary-title">Total Stok Masuk</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-red"><i className="fas fa-arrow-up"></i></div>
        <span className="summary-percentage negative"><i className="fas fa-arrow-down"></i>-5%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.keluar)}</h3>
        <p className="summary-title">Total Stok Keluar</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-inventory">
      <div className="summary-card-header">
        <div className="summary-icon bg-emerald"><i className="fas fa-boxes"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+3%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.sisa)}</h3>
        <p className="summary-title">Total Sisa Stok</p>
      </div>
    </div>
    <div className="summary-card kpi-card tone-saas">
      <div className="summary-card-header">
        <div className="summary-icon bg-indigo"><i className="fas fa-vault"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+1.4%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatIDR(kpi.assetValue, { compact: true })}</h3>
        <p className="summary-title">Total Nilai Aset Stok</p>
      </div>
    </div>
    <div className="summary-card kpi-card">
      <div className="summary-card-header">
        <div className="summary-icon bg-amber"><i className="fas fa-right-left"></i></div>
        <span className="summary-percentage positive"><i className="fas fa-arrow-up"></i>+8%</span>
      </div>
      <div className="summary-card-body">
        <h3 className="summary-value">{formatNumber(kpi.transfer)}</h3>
        <p className="summary-title">Mutasi Transfer Antar Cabang</p>
      </div>
    </div>
  </div>
);

export default LaporanStokKpi;
