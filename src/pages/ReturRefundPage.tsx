import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { ReturnKpi } from '../components/ReturnKpi';
import { ReturnCharts } from '../components/ReturnCharts';
import { ReturnFiltersBar } from '../components/ReturnFiltersBar';
import { ReturnTable } from '../components/ReturnTable';
import { ReturnDrawer } from '../components/ReturnDrawer';
import { useReturnList } from '../lib/useReturnList';
import type { Return } from '../lib/retur.types';

const ReturRefundPage: React.FC = () => {
  const r = useReturnList();
  const [active, setActive] = useState<Return | null>(null);
  const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

  return (
    <PageLayout
      title="Retur & Refund"
      subtitle="Approval workflow · Integrasi stok · Audit trail"
      actions={
        <button className="btn btn-primary btn-sm">
          <i className="fas fa-plus"></i> Ajukan Retur
        </button>
      }
    >
      <ReturnKpi summary={r.summary} />
      <ReturnCharts byReason={r.byReason} byStatus={r.byStatus} byStockFate={r.byStockFate} />
      <ReturnFiltersBar filters={r.filters} onChange={r.setF} onReset={r.reset} />
      <ReturnTable rows={r.filtered} onOpen={setActive} />
      <ReturnDrawer
        open={!!active}
        onClose={() => setActive(null)}
        ret={active}
        onApprove={(x) => { noop(`Approve ${x.id}`); setActive(null); }}
        onReject={(x) => { noop(`Reject ${x.id}`); setActive(null); }}
      />
    </PageLayout>
  );
};

export default ReturRefundPage;
