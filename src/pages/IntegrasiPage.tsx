import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import IntHeader from '../components/IntHeader';
import IntKpi from '../components/IntKpi';
import { IntCategoryBar, IntGrid, IntConfigModal } from '../components/IntGrid';
import { useIntegrasi } from '../lib/useIntegrasi';
import type { Integration } from '../lib/integrasi.types';

const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

const IntegrasiPage: React.FC = () => {
  const it = useIntegrasi();
  const storeName = (id: string) => it.stores.find((s) => s.id === id)?.name ?? id;

  const [configFor, setConfigFor] = useState<Integration | null>(null);

  return (
    <PageLayout title="Integrasi" subtitle="Hubungkan POS dengan payment, delivery, marketplace, accounting, dan sistem internal">
      <IntKpi kpi={it.kpi} />

      <IntCategoryBar
        items={it.byCategory}
        active={it.cat}
        onPick={(k) => it.setCat(k as typeof it.cat)}
        totalAll={it.items.length}
      />

      <IntHeader
        q={it.q}
        onQ={it.setQ}
        status={it.status}
        onStatus={it.setStatus}
        scope={it.scope}
        onScope={it.setScope}
        onExport={() => noop('Export Integrasi')}
        role={it.role}
        canExport={it.can(it.role, 'export')}
        totalAll={it.items.length}
        totalShown={it.filtered.length}
      />

      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Integrasi</h2>
          <span className="badge badge-info">Tenant company_id aktif</span>
        </div>
        <IntGrid
          items={it.filtered}
          storeName={storeName}
          onConfigure={(i) => setConfigFor(i)}
          onConnect={(i) => it.connect(i.id)}
          onDisconnect={(i) => it.disconnect(i.id)}
          canConnect={it.can(it.role, 'connect')}
          canConfigure={it.can(it.role, 'configure')}
        />
      </section>

      <IntConfigModal
        open={configFor !== null}
        integration={configFor}
        stores={it.stores}
        onClose={() => setConfigFor(null)}
        onSave={(patch) => {
          if (configFor) {
            it.setScopeSt(configFor.id, patch.scope, patch.storeIds);
            it.updateMeta(configFor.id, patch.meta);
          }
          setConfigFor(null);
        }}
        onTest={() => configFor ? it.testConnection(configFor.id) : { ok: false, latencyMs: 0, message: 'Pilih integrasi' }}
      />
    </PageLayout>
  );
};

export default IntegrasiPage;
