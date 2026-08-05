import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { TransactionKpi } from '../components/TransactionKpi';
import { TransactionFiltersBar } from '../components/TransactionFiltersBar';
import { TransactionTable } from '../components/TransactionTable';
import { TransactionDrawer } from '../components/TransactionDrawer';
import { useTransactionList } from '../lib/useTransactionList';
import type { Transaction } from '../lib/transaction.types';

const RiwayatTransaksiPage: React.FC = () => {
  const t = useTransactionList();
  const [active, setActive] = useState<Transaction | null>(null);

  const noop = (label: string) => alert(`Aksi "${label}" diproses (mock).`);

  return (
    <PageLayout
      title="Riwayat Transaksi"
      subtitle="Audit · Refund · Void · Sinkronisasi"
      actions={
        <button className="btn btn-secondary btn-sm">
          <i className="fas fa-file-export"></i> Export
        </button>
      }
    >
      <TransactionKpi kpi={t.kpi} />
      <TransactionFiltersBar filters={t.filters} onChange={t.setF} onReset={t.reset} />

      <TransactionTable
        rows={t.slice}
        page={t.page}
        totalPages={t.totalPages}
        pageSize={t.pageSize}
        onPage={t.setPage}
        sortKey={t.sortKey}
        sortDir={t.sortDir}
        onSort={t.toggleSort}
        onOpen={(trx) => setActive(trx)}
      />

      <TransactionDrawer
        open={!!active}
        onClose={() => setActive(null)}
        trx={active}
        onPrint={(x) => noop(`Cetak ${x.invoiceNo}`)}
        onRefund={(x) => noop(`Refund ${x.invoiceNo}`)}
        onVoid={(x) => noop(`Void ${x.invoiceNo}`)}
        onSend={(x) => noop(`Kirim ${x.invoiceNo}`)}
      />
    </PageLayout>
  );
};

export default RiwayatTransaksiPage;
