import React from 'react';

interface Props {
  search: string;
  onSearch: (s: string) => void;
  onScan: (code: string) => void;
  scanRef: React.RefObject<HTMLInputElement | null>;
  categories: string[];
  activeCategory: string;
  onCategory: (c: string) => void;
}

export const SearchScanBar: React.FC<Props> = ({ search, onSearch, onScan, scanRef, categories, activeCategory, onCategory }) => {
  return (
    <div className="search-scan">
      <div className="search-scan-row">
        <div className="search-input-wrap">
          <i className="fas fa-search"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Cari produk, SKU, atau kategori…"
            aria-label="Cari produk"
          />
          {search && (
            <button type="button" className="clear-btn" onClick={() => onSearch('')} aria-label="Bersihkan pencarian">
              <i className="fas fa-xmark"></i>
            </button>
          )}
        </div>

        <div className="scan-input-wrap">
          <i className="fas fa-barcode"></i>
          <input
            ref={scanRef}
            type="text"
            placeholder="Scan barcode (auto-add)…"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const v = (e.currentTarget.value || '').trim();
                if (v) { onScan(v); e.currentTarget.value = ''; }
              }
            }}
            aria-label="Scan barcode"
          />
          <span className="hint">Enter</span>
        </div>
      </div>

      <div className="category-chips" role="tablist">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={activeCategory === c}
            className={`category-chip ${activeCategory === c ? 'active' : ''}`}
            onClick={() => onCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchScanBar;
