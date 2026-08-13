import React from 'react';
import type { Integration } from '../lib/integrasi.types';
import type { StoreOption } from '../lib/store.types';
import { formatDate, formatTime } from '../lib/format';

interface CategoryStat {
  key: string;
  label: string;
  icon: string;
  total: number;
  connected: number;
}

interface CategoryBarProps {
  items: CategoryStat[];
  active: string;
  onPick: (k: string) => void;
  totalAll: number;
}

export const IntCategoryBar: React.FC<CategoryBarProps> = (p) => (
  <div className="it-cat-bar" role="tablist" aria-label="Kategori integrasi">
    <button
      type="button"
      className={`it-cat ${p.active === 'all' ? 'on' : ''}`}
      onClick={() => p.onPick('all')}
      role="tab"
      aria-selected={p.active === 'all'}
    >
      <i className="fas fa-layer-group"></i>
      <div>
        <div className="lab">Semua</div>
        <div className="cnt">{p.totalAll}</div>
      </div>
    </button>
    {p.items.map((c) => (
      <button
        key={c.key}
        type="button"
        className={`it-cat ${p.active === c.key ? 'on' : ''}`}
        onClick={() => p.onPick(c.key)}
        role="tab"
        aria-selected={p.active === c.key}
      >
        <i className={`fas ${c.icon}`}></i>
        <div>
          <div className="lab">{c.label}</div>
          <div className="cnt">{c.connected}/{c.total}</div>
        </div>
      </button>
    ))}
  </div>
);

interface GridProps {
  items: Integration[];
  storeName: (id: string) => string;
  onConfigure: (i: Integration) => void;
  onConnect: (i: Integration) => void;
  onDisconnect: (i: Integration) => void;
  canConnect: boolean;
  canConfigure: boolean;
}

const STATUS_META = {
  connected:    { label: 'Connected',    cls: 'green',  icon: 'fa-link' },
  disconnected: { label: 'Disconnected', cls: 'slate',  icon: 'fa-unlink' },
  error:        { label: 'Error',        cls: 'red',    icon: 'fa-triangle-exclamation' },
  pending:      { label: 'Pending',      cls: 'amber',  icon: 'fa-hourglass-half' },
} as const;

export const IntGrid: React.FC<GridProps> = (p) => {
  if (p.items.length === 0) {
    return (
      <div className="it-empty">
        <i className="fas fa-plug-circle-xmark"></i>
        <strong>Tidak ada integrasi sesuai filter</strong>
        <small>Coba ubah kategori, status, atau kata kunci pencarian.</small>
      </div>
    );
  }
  return (
    <div className="it-grid">
      {p.items.map((i) => {
        const meta = STATUS_META[i.status];
        return (
          <div key={i.id} className={`it-card ${i.status}`}>
            <div className="it-card-head">
              <div className="it-brand" style={{ background: i.brandColor }}>
                <i className={`fas ${i.icon}`}></i>
              </div>
              <div className="it-title">
                <div className="name">{i.displayName}</div>
                <div className="provider">{i.provider}</div>
              </div>
              <span className={`it-status ${meta.cls}`}>
                <i className={`fas ${meta.icon}`}></i>{meta.label}
              </span>
            </div>
            <p className="it-desc">{i.description}</p>

            <div className="it-meta">
              <div className="it-scope">
                <i className={`fas ${i.scope === 'company' ? 'fa-building' : 'fa-store'}`}></i>
                {i.scope === 'company'
                  ? 'Company-wide'
                  : (i.storeIds.length === 0 ? 'Outlet · belum di-assign' : `Outlet · ${i.storeIds.length} toko`)}
              </div>
              {i.lastSyncAt && (
                <div className="it-sync">
                  <i className="fas fa-clock-rotate-left"></i>
                  Last sync {formatDate(i.lastSyncAt)} · {formatTime(i.lastSyncAt)}
                </div>
              )}
            </div>

            {i.apiKeyMasked && (
              <div className="it-key">
                <i className="fas fa-key"></i>
                <span className="lbl">API Key</span>
                <code>{i.apiKeyMasked}</code>
              </div>
            )}

            {i.status === 'error' && i.meta.find((m) => m.key === 'Error') && (
              <div className="it-alert">
                <i className="fas fa-circle-exclamation"></i>
                <span>{i.meta.find((m) => m.key === 'Error')?.value}</span>
                <span className="hint">→ {i.meta.find((m) => m.key === 'Action')?.value ?? 'Cek konfigurasi'}</span>
              </div>
            )}

            <div className="it-actions">
              {i.status === 'connected' ? (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => p.onConfigure(i)}
                    disabled={!p.canConfigure}
                  >
                    <i className="fas fa-sliders"></i> Konfigurasi
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => { if (confirm(`Putuskan ${i.displayName}?`)) p.onDisconnect(i); }}
                    disabled={!p.canConnect}
                  >
                    <i className="fas fa-unlink"></i> Disconnect
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => p.onConnect(i)}
                  disabled={!p.canConnect}
                  title={p.canConnect ? 'Connect' : 'Tidak diizinkan'}
                >
                  <i className="fas fa-plug"></i> Connect
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ========== Configure Modal ==========
interface ConfigProps {
  open: boolean;
  integration: Integration | null;
  stores: StoreOption[];
  onClose: () => void;
  onSave: (patch: { meta: Integration['meta']; scope: 'company' | 'store'; storeIds: string[] }) => void;
  onTest: () => { ok: boolean; latencyMs: number; message: string };
}

export const IntConfigModal: React.FC<ConfigProps> = (p) => {
  const [meta, setMeta] = React.useState<Integration['meta']>([]);
  const [scope, setScope] = React.useState<'company' | 'store'>('company');
  const [picked, setPicked] = React.useState<Set<string>>(new Set());
  const [test, setTest] = React.useState<{ ok: boolean; latencyMs: number; message: string } | null>(null);

  React.useEffect(() => {
    if (p.open && p.integration) {
      setMeta(p.integration.meta.map((m) => ({ ...m })));
      setScope(p.integration.scope);
      setPicked(new Set(p.integration.storeIds));
      setTest(null);
    }
  }, [p.open, p.integration]);

  if (!p.open || !p.integration) return null;

  const updateMeta = (i: number, value: string) => setMeta((cur) => cur.map((m, idx) => (idx === i ? { ...m, value } : m)));
  const addMeta = () => setMeta((cur) => [...cur, { key: '', value: '' }]);
  const delMeta = (i: number) => setMeta((cur) => cur.filter((_, idx) => idx !== i));
  const toggleStore = (id: string) => setPicked((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="sp-modal-overlay" onClick={p.onClose} role="dialog" aria-modal="true">
      <div className="sp-modal it-config" onClick={(e) => e.stopPropagation()}>
        <header className="sp-modal-head">
          <div className="it-modal-title">
            <div className="it-brand sm" style={{ background: p.integration.brandColor }}>
              <i className={`fas ${p.integration.icon}`}></i>
            </div>
            <div>
              <h3>{p.integration.displayName}</h3>
              <small>{p.integration.provider} · {p.integration.category}</small>
            </div>
          </div>
          <button type="button" className="sp-modal-close" onClick={p.onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <div className="it-form-section">
            <h4><i className="fas fa-globe"></i> Scope Akses</h4>
            <div className="it-scope-pick">
              <label className={`it-scope-card ${scope === 'company' ? 'on' : ''}`}>
                <input type="radio" name="scope" checked={scope === 'company'} onChange={() => setScope('company')} />
                <i className="fas fa-building"></i>
                <strong>Company-wide</strong>
                <small>Berlaku untuk semua outlet di tenant.</small>
              </label>
              <label className={`it-scope-card ${scope === 'store' ? 'on' : ''}`}>
                <input type="radio" name="scope" checked={scope === 'store'} onChange={() => setScope('store')} />
                <i className="fas fa-store"></i>
                <strong>Outlet tertentu</strong>
                <small>Pilih outlet di bawah ini.</small>
              </label>
            </div>
            {scope === 'store' && (
              <div className="sp-assign-list" style={{ marginTop: 10 }}>
                {p.stores.map((s) => {
                  const on = picked.has(s.id);
                  return (
                    <label key={s.id} className={`sp-assign-row ${on ? 'on' : ''}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleStore(s.id)} />
                      <i className="fas fa-store"></i>
                      <span>{s.name}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          <div className="it-form-section">
            <h4><i className="fas fa-key"></i> Konfigurasi</h4>
            <div className="it-meta-list">
              {meta.map((m, i) => (
                <div className="it-meta-row" key={i}>
                  <input
                    className="k"
                    value={m.key}
                    placeholder="Key"
                    onChange={(e) => setMeta((cur) => cur.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))}
                    readOnly={m.key === 'Environment' || m.key === 'Currency' || m.key === 'Region' || m.key === 'Service' || m.key === 'Provider' || m.key === 'Modul' || m.key === 'Tipe' || m.key === 'Quota' || m.key === 'Pesanan/hr'}
                  />
                  <input
                    className="v"
                    value={m.value}
                    placeholder="Value"
                    onChange={(e) => updateMeta(i, e.target.value)}
                    type={m.sensitive ? 'password' : 'text'}
                  />
                  <button type="button" className="btn-icon" onClick={() => delMeta(i)} title="Hapus" aria-label="Hapus">
                    <i className="fas fa-xmark"></i>
                  </button>
                </div>
              ))}
              <button type="button" className="btn btn-secondary btn-sm" onClick={addMeta}>
                <i className="fas fa-plus"></i> Tambah Field
              </button>
            </div>
          </div>

          <div className="it-form-section">
            <h4><i className="fas fa-bolt"></i> Test Connection</h4>
            <div className="it-test">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setTest(p.onTest())}
                disabled={p.integration.status !== 'connected'}
              >
                <i className="fas fa-satellite-dish"></i> Ping sekarang
              </button>
              {test && (
                <span className={`it-test-result ${test.ok ? 'ok' : 'bad'}`}>
                  <i className={`fas ${test.ok ? 'fa-check-circle' : 'fa-circle-xmark'}`}></i>
                  {test.message}
                </span>
              )}
            </div>
          </div>
        </div>
        <footer className="sp-modal-foot">
          <small style={{ color: 'var(--text-muted)', marginRight: 'auto' }}>
            <i className="fas fa-shield-halved"></i> Tenant terisolasi via company_id.
          </small>
          <button type="button" className="btn btn-secondary btn-sm" onClick={p.onClose}>Batal</button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => p.onSave({ meta, scope, storeIds: Array.from(picked) })}
          >
            <i className="fas fa-save"></i> Simpan
          </button>
        </footer>
      </div>
    </div>
  );
};
