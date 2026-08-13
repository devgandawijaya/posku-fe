import React from 'react';
import type { Category } from '../lib/kategori.types';
import { mockStores } from '../lib/mockKategori';
import { formatIDR, formatNumber } from '../lib/format';

interface Row { kind: 'root' | 'sub'; cat: Category; }

interface Props {
  rows: Row[];
  expanded: Set<string>;
  onToggleExpand: (id: string) => void;
  selected: Set<string>;
  onToggleOne: (id: string) => void;
  onToggleAll: () => void;
  onToggleStatus: (c: Category) => void;
  onEdit: (c: Category) => void;
  onDelete: (c: Category) => void;
  onAssign: (c: Category) => void;
}

const resolveStoreIds = (c: Category): string[] =>
  c.storeIds === 'all' ? mockStores.map((s) => s.id) : c.storeIds;

const ScopeCell: React.FC<{ c: Category }> = ({ c }) => {
  const ids = resolveStoreIds(c);
  const names = ids.map((id) => mockStores.find((s) => s.id === id)?.name ?? id);
  const all = c.storeIds === 'all';
  return (
    <div className="kt-scope-list">
      {all && <span className="kt-scope-pill all"><i className="fas fa-globe"></i> Semua</span>}
      {!all && names.map((n, i) => (
        <span key={ids[i]} className="kt-scope-pill">{n}</span>
      ))}
    </div>
  );
};

const StockCell: React.FC<{ c: Category }> = ({ c }) => {
  const total = c.perStoreStock.reduce((a, x) => a + x.qty, 0);
  return (
    <div className="kt-stock-cell">
      <span className="total">{formatNumber(total)}</span>
      <div className="per-store">
        {c.perStoreStock.map((s) => (
          <span key={s.storeId}>{s.storeName.replace('Toko ', '').replace('Cabang ', 'C-')}: <strong>{s.qty}</strong></span>
        ))}
      </div>
    </div>
  );
};

const KategoriTable: React.FC<Props> = (p) => {
  const rootRows = p.rows.filter((r) => r.kind === 'root');
  const allRootsSelected = rootRows.length > 0 && rootRows.every((r) => p.selected.has(r.cat.id));
  const someRootsSelected = rootRows.some((r) => p.selected.has(r.cat.id));

  return (
    <div className="table-container kt-tree">
      <table className="data-table">
        <thead>
          <tr>
            <th className="col-check">
              <input
                type="checkbox"
                checked={allRootsSelected}
                ref={(el) => { if (el) el.indeterminate = !allRootsSelected && someRootsSelected; }}
                onChange={p.onToggleAll}
                aria-label="Pilih semua root"
              />
            </th>
            <th>Kategori</th>
            <th>Scope Cabang</th>
            <th className="text-right">Total Produk</th>
            <th className="text-right">Omzet</th>
            <th className="text-center">Status</th>
            <th className="text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {p.rows.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                <i className="fas fa-inbox" style={{ marginRight: 6 }}></i>Tidak ada kategori sesuai filter.
              </td>
            </tr>
          ) : p.rows.map((r) => {
            const isExpanded = p.expanded.has(r.cat.id);
            const isRoot = r.kind === 'root';
            return (
              <tr key={r.cat.id} className={isRoot ? '' : 'kt-sub-row'}>
                <td className="col-check">
                  <input
                    type="checkbox"
                    checked={p.selected.has(r.cat.id)}
                    onChange={() => p.onToggleOne(r.cat.id)}
                    aria-label={`Pilih ${r.cat.name}`}
                  />
                </td>
                <td>
                  <div className="kt-cat-name">
                    {isRoot ? (
                      <button
                        type="button"
                        className={`kt-tree-toggle ${isExpanded ? 'expanded' : ''}`}
                        onClick={() => p.onToggleExpand(r.cat.id)}
                        aria-label={isExpanded ? 'Tutup sub' : 'Buka sub'}
                      >
                        <i className="fas fa-chevron-right"></i>
                      </button>
                    ) : (
                      <span style={{ width: 18, display: 'inline-block' }}></span>
                    )}
                    <span className="kt-cat-thumb"><i className={`fas ${r.cat.icon}`}></i></span>
                    <div className="kt-cat-text">
                      <div className="name">{r.cat.name}</div>
                      <div className="code">{r.cat.code}</div>
                    </div>
                  </div>
                </td>
                <td><ScopeCell c={r.cat} /></td>
                <td className="text-right"><StockCell c={r.cat} /></td>
                <td className="text-right font-medium">{formatIDR(r.cat.totalOmzet, { compact: true })}</td>
                <td className="text-center">
                  <button
                    type="button"
                    className={`kt-toggle ${r.cat.status === 'active' ? 'on' : ''}`}
                    onClick={() => isRoot && p.onToggleStatus(r.cat)}
                    aria-label={`Status ${r.cat.status}`}
                    disabled={!isRoot}
                    title={isRoot ? 'Klik untuk ubah' : 'Sub-kategori mengikuti parent'}
                  ></button>
                </td>
                <td className="text-center">
                  <div className="kt-actions">
                    <button className="btn-icon" onClick={() => p.onEdit(r.cat)} aria-label="Edit" title="Edit"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon" onClick={() => p.onAssign(r.cat)} aria-label="Assign Store" title="Assign Store"><i className="fas fa-store"></i></button>
                    <button className="btn-icon" aria-label="Hapus" title="Hapus" onClick={() => { if (confirm(`Hapus ${r.cat.name}?`)) p.onDelete(r.cat); }}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default KategoriTable;
