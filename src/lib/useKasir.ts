/** Kasir cart + scan + paginate + shortcut. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CartItem, HoldOrder, PaymentMethod, Product, Voucher } from './kasir.types';
import { mockHoldOrders, mockProducts, mockShift, mockVouchers } from './mockKasir';

export const TAX_PCT = 11;

export interface KasirTotals {
  itemsSubtotal: number;
  itemDiscount: number;
  afterItemDiscount: number;
  voucherDiscount: number;
  taxBase: number;
  tax: number;
  grand: number;
  itemCount: number;
}

export const useKasir = () => {
  const [activeCategory, setActiveCategoryRaw] = useState<string>('Semua');
  const [search, setSearchRaw] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [itemDiscountPct, setItemDiscountPct] = useState(0);
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [payment, setPayment] = useState<PaymentMethod>('cash');
  const [holdOrders, setHoldOrders] = useState<HoldOrder[]>(mockHoldOrders);
  const [page, setPage] = useState(1);
  const pageSize = 24;
  const scanRef = useRef<HTMLInputElement | null>(null);

  const setActiveCategory = useCallback((c: string) => { setActiveCategoryRaw(c); setPage(1); }, []);
  const setSearch         = useCallback((s: string) => { setSearchRaw(s);        setPage(1); }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mockProducts.filter((p) => {
      if (activeCategory !== 'Semua' && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, search]);

  const addItem = useCallback((p: Product) => {
    if (p.stock <= 0) return;
    setCart((cur) => {
      const i = cur.findIndex((c) => c.productId === p.id);
      if (i >= 0) {
        const next = [...cur];
        next[i] = { ...next[i], qty: Math.min(p.stock, next[i].qty + 1) };
        return next;
      }
      return [...cur, { productId: p.id, name: p.name, price: p.price, qty: 1, discountPct: 0 }];
    });
  }, []);

  const incQty = useCallback((id: string) => {
    setCart((cur) => cur.map((c) => {
      if (c.productId !== id) return c;
      const p = mockProducts.find((x) => x.id === id);
      return { ...c, qty: Math.min(p?.stock ?? c.qty, c.qty + 1) };
    }));
  }, []);

  const decQty = useCallback((id: string) => {
    setCart((cur) => cur.flatMap((c) => c.productId !== id ? [c] : c.qty <= 1 ? [] : [{ ...c, qty: c.qty - 1 }]));
  }, []);

  const setQty = useCallback((id: string, q: number) => {
    setCart((cur) => cur.flatMap((c) => {
      if (c.productId !== id) return [c];
      if (q <= 0) return [];
      const p = mockProducts.find((x) => x.id === id);
      return [{ ...c, qty: Math.min(p?.stock ?? q, q) }];
    }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setCart((cur) => cur.filter((c) => c.productId !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setVoucher(null);
    setItemDiscountPct(0);
  }, []);

  const applyVoucher = useCallback((code: string) => {
    const v = mockVouchers.find((x) => x.code.toUpperCase() === code.trim().toUpperCase());
    if (!v) return { ok: false, msg: 'Voucher tidak ditemukan' };
    const itemsSubtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
    if (v.minSpend && itemsSubtotal < v.minSpend) {
      return { ok: false, msg: `Min. belanja ${v.minSpend.toLocaleString('id-ID')}` };
    }
    setVoucher(v);
    return { ok: true, msg: `${v.label} diterapkan` };
  }, [cart]);

  const removeVoucher = useCallback(() => setVoucher(null), []);

  const totals: KasirTotals = useMemo(() => {
    const itemsSubtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const itemDiscount = cart.reduce((a, c) => a + c.price * c.qty * (c.discountPct / 100), 0);
    const afterItem = itemsSubtotal - itemDiscount;
    const lineDiscount = afterItem * (itemDiscountPct / 100);
    const afterLine = afterItem - lineDiscount;
    const voucherDiscount = voucher
      ? (voucher.type === 'percent' ? afterLine * (voucher.value / 100) : Math.min(voucher.value, afterLine))
      : 0;
    const taxBase = Math.max(0, afterLine - voucherDiscount);
    const tax = taxBase * (TAX_PCT / 100);
    const grand = taxBase + tax;
    const itemCount = cart.reduce((a, c) => a + c.qty, 0);
    return { itemsSubtotal, itemDiscount, afterItemDiscount: afterLine, voucherDiscount, taxBase, tax, grand, itemCount };
  }, [cart, itemDiscountPct, voucher]);

  const holdCart = useCallback(() => {
    if (cart.length === 0) return;
    const id = `INV-${2043 + holdOrders.length}`;
    setHoldOrders((cur) => [
      { id, customer: '—', cashier: mockShift.cashier, itemCount: totals.itemCount, total: totals.grand, savedAt: 'baru saja' },
      ...cur,
    ]);
    clearCart();
  }, [cart.length, totals.itemCount, totals.grand, holdOrders.length, clearCart]);

  const recallOrder = useCallback((id: string) => {
    setHoldOrders((cur) => cur.filter((h) => h.id !== id));
  }, []);
  const removeHold = useCallback((id: string) => {
    setHoldOrders((cur) => cur.filter((h) => h.id !== id));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (e.key === 'F2') { e.preventDefault(); scanRef.current?.focus(); return; }
      if (e.key === 'Escape') {
        if (search) { setSearch(''); return; }
        if (cart.length) { clearCart(); return; }
        scanRef.current?.blur();
        return;
      }
      if (e.key === 'F4') { e.preventDefault(); holdCart(); return; }
      if (e.key === 'F8') {
        e.preventDefault();
        const order: PaymentMethod[] = ['cash', 'qris', 'debit', 'credit', 'ewallet'];
        const idx = order.indexOf(payment);
        setPayment(order[(idx + 1) % order.length]);
        return;
      }
      if (e.key === 'F9') {
        e.preventDefault();
        if (cart.length) {
          alert(`Pembayaran ${totals.grand.toLocaleString('id-ID')} via ${payment.toUpperCase()} diproses.`);
          clearCart();
        }
        return;
      }
      if (inField) return;
      if (e.key === '+' && cart[0]) { e.preventDefault(); incQty(cart[0].productId); }
      if (e.key === '-' && cart[0]) { e.preventDefault(); decQty(cart[0].productId); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [cart, search, payment, totals.grand, clearCart, holdCart, incQty, decQty, setSearch]);

  return {
    shift: mockShift,
    products: mockProducts,
    filtered,
    categories: ['Semua', 'Kopi', 'Teh', 'Minuman', 'Makanan', 'Snack', 'ATK'],
    activeCategory, setActiveCategory,
    search, setSearch,
    scanRef,
    cart, addItem, incQty, decQty, setQty, removeItem, clearCart,
    itemDiscountPct, setItemDiscountPct,
    voucher, applyVoucher, removeVoucher,
    payment, setPayment,
    totals,
    holdOrders, holdCart, recallOrder, removeHold,
    page, setPage, pageSize,
  };
};
