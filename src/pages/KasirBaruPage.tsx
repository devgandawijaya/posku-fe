import React, { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { KasirHeader } from '../components/KasirHeader';
import { SearchScanBar } from '../components/SearchScanBar';
import { ProductGrid } from '../components/ProductGrid';
import { CartPanel } from '../components/CartPanel';
import { HoldOrderDrawer } from '../components/HoldOrderDrawer';
import { KbdHint } from '../components/KbdHint';
import { useKasir } from '../lib/useKasir';
import { mockProducts } from '../lib/mockKasir';

const KasirBaruPage: React.FC = () => {
  const k = useKasir();
  const [holdOpen, setHoldOpen] = useState(false);

  // Scan handler: lookup by barcode then addItem
  const onScan = (code: string) => {
    const found = mockProducts.find((p) => p.barcode === code || p.sku.toLowerCase() === code.toLowerCase());
    if (found) {
      k.addItem(found);
      k.scanRef.current?.focus();
    } else {
      k.scanRef.current?.focus();
    }
  };

  return (
    <PageLayout
      title="Kasir Baru"
      subtitle="Transaksi cepat · scan · voucher · multi-payment"
      actions={
        <span className="badge badge-success" style={{ alignSelf: 'center' }}>
          <i className="fas fa-bolt" style={{ marginRight: 4 }}></i> Mode Cepat
        </span>
      }
    >
      <KasirHeader shift={k.shift} holdOrders={k.holdOrders} onOpenHold={() => setHoldOpen(true)} />

      <div className="kasir-grid">
        <div>
          <SearchScanBar
            search={k.search}
            onSearch={k.setSearch}
            onScan={onScan}
            scanRef={k.scanRef}
            categories={k.categories}
            activeCategory={k.activeCategory}
            onCategory={k.setActiveCategory}
          />
          <ProductGrid
            products={k.filtered}
            page={k.page}
            pageSize={k.pageSize}
            onPage={k.setPage}
            onAdd={k.addItem}
          />
          <KbdHint />
        </div>

        <CartPanel
          cart={k.cart}
          totals={k.totals}
          itemDiscountPct={k.itemDiscountPct}
          setItemDiscountPct={k.setItemDiscountPct}
          voucher={k.voucher}
          applyVoucher={k.applyVoucher}
          removeVoucher={k.removeVoucher}
          payment={k.payment}
          setPayment={k.setPayment}
          incQty={k.incQty}
          decQty={k.decQty}
          setQty={k.setQty}
          removeItem={k.removeItem}
          clearCart={k.clearCart}
          holdCart={k.holdCart}
        />
      </div>

      <HoldOrderDrawer
        open={holdOpen}
        onClose={() => setHoldOpen(false)}
        holdOrders={k.holdOrders}
        onRecall={k.recallOrder}
        onRemove={k.removeHold}
      />
    </PageLayout>
  );
};

export default KasirBaruPage;
