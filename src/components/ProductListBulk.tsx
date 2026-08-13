import React from 'react';

interface Props {
  count: number;
  onClear: () => void;
  onTransfer: () => void;
  onDelete: () => void;
  onActivate: () => void;
  onDeactivate: () => void;
}

export const ProductListBulk: React.FC<Props> = ({ count, onClear, onTransfer, onDelete, onActivate, onDeactivate }) => {
  if (count === 0) return null;
  return (
    <div className="dp-bulk" role="region" aria-label="Aksi massal">
      <span><span className="count">{count}</span> produk dipilih</span>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onClear}>
        <i className="fas fa-xmark"></i> Batal
      </button>
      <div className="spacer"></div>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onTransfer}>
        <i className="fas fa-right-left"></i> Transfer
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onActivate}>
        <i className="fas fa-check"></i> Aktifkan
      </button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onDeactivate}>
        <i className="fas fa-ban"></i> Nonaktifkan
      </button>
      <button
        type="button"
        className="btn btn-sm"
        style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
        onClick={() => { if (confirm(`Hapus ${count} produk?`)) onDelete(); }}
      >
        <i className="fas fa-trash"></i> Hapus
      </button>
    </div>
  );
};

export default ProductListBulk;
