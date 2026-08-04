import React, { useState } from 'react';
import type { CartItem, PaymentMethod } from '../lib/kasir.types';
import { formatIDR } from '../lib/format';

interface Props {
  cart: CartItem[];
  totals: {
    itemsSubtotal: number;
    itemDiscount: number;
    afterItemDiscount: number;
    voucherDiscount: number;
    taxBase: number;
    tax: number;
    grand: number;
    itemCount: number;
  };
  itemDiscountPct: number;
  setItemDiscountPct: (n: number) => void;
  voucher: { code: string; label: string } | null;
  applyVoucher: (code: string) => { ok: boolean; msg: string };
  removeVoucher: () => void;
  payment: PaymentMethod;
  setPayment: (m: PaymentMethod) => void;
  incQty: (id: string) => void;
  decQty: (id: string) => void;
  setQty: (id: string, q: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  holdCart: () => void;
}

const PAYMENTS: Array<{ value: PaymentMethod; label: string; icon: string }> = [
  { value: 'cash',   label: 'Tunai',     icon: 'fa-money-bill-wave' },
  { value: 'qris',   label: 'QRIS',      icon: 'fa-qrcode' },
  { value: 'ewallet',label: 'E-Wallet',  icon: 'fa-mobile-screen' },
  { value: 'debit',  label: 'Debit',     icon: 'fa-credit-card' },
  { value: 'credit', label: 'Kredit',    icon: 'fa-credit-card' },
];

export const CartPanel: React.FC<Props> = (p) => {
  const [voucherInput, setVoucherInput] = useState('');
  const [discountInput, setDiscountInput] = useState(String(p.itemDiscountPct || ''));
  const [msg, setMsg] = useState<string>('');

  return (
    <aside className="cart-sticky" aria-label="Keranjang & checkout">
      <div className="cart-sticky-header">
        <div className="cart-title"><i className="fas fa-shopping-cart" style={{ marginRight: 6, color: 'var(--primary)' }}></i>Keranjang</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="cart-count">{p.totals.itemCount} item</span>
          {p.cart.length > 0 && (
            <button type="button" className="btn-link" style={{ color: 'var(--danger)' }} onClick={p.clearCart}>
              <i className="fas fa-trash"></i> Clear
            </button>
          )}
        </div>
      </div>

      <div className="cart-items">
        {p.cart.length === 0 ? (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            <i className="fas fa-cart-plus" style={{ fontSize: 32, color: 'var(--border-color)', marginBottom: 6 }}></i>
            <div>Keranjang kosong</div>
            <div style={{ fontSize: 11 }}>Pilih produk atau scan barcode.</div>
          </div>
        ) : p.cart.map((c) => (
          <div className="cart-item" key={c.productId}>
            <div>
              <div className="ci-name" title={c.name}>{c.name}</div>
              <div className="ci-meta">{formatIDR(c.price)} {c.discountPct > 0 && <span style={{ color: 'var(--success)' }}>· -{c.discountPct}%</span>}</div>
            </div>
            <div className="ci-amt">{formatIDR(c.price * c.qty * (1 - c.discountPct / 100))}</div>
            <div className="ci-actions">
              <div className="qty-stepper">
                <button type="button" onClick={() => p.decQty(c.productId)} aria-label="Kurangi"><i className="fas fa-minus"></i></button>
                <input
                  type="number"
                  value={c.qty}
                  onChange={(e) => p.setQty(c.productId, Number(e.target.value))}
                  aria-label={`Jumlah ${c.name}`}
                />
                <button type="button" onClick={() => p.incQty(c.productId)} aria-label="Tambah"><i className="fas fa-plus"></i></button>
              </div>
              <button type="button" className="btn-icon" onClick={() => p.removeItem(c.productId)} aria-label="Hapus item">
                <i className="fas fa-xmark"></i>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-discount">
        <div className="discount-row">
          <input
            type="number"
            placeholder="Diskon seluruh (%)"
            value={discountInput}
            onChange={(e) => setDiscountInput(e.target.value)}
            onBlur={() => p.setItemDiscountPct(Math.max(0, Math.min(100, Number(discountInput) || 0)))}
            min={0} max={100}
            aria-label="Diskon persen seluruh"
          />
        </div>
        <div className="voucher-row">
          <input
            type="text"
            placeholder="Kode voucher"
            value={voucherInput}
            onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
            disabled={!!p.voucher}
            aria-label="Kode voucher"
          />
          {p.voucher ? (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => { p.removeVoucher(); setVoucherInput(''); }}>
              <i className="fas fa-xmark"></i>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                const res = p.applyVoucher(voucherInput);
                setMsg(res.msg);
                if (res.ok) setVoucherInput('');
                setTimeout(() => setMsg(''), 2000);
              }}
              disabled={!voucherInput.trim()}
            >
              Pakai
            </button>
          )}
        </div>
        {p.voucher && (
          <div className="voucher-applied">
            <span><i className="fas fa-ticket"></i> {p.voucher.code} — {p.voucher.label}</span>
          </div>
        )}
        {msg && !p.voucher && <div style={{ fontSize: 11, color: 'var(--danger)' }}>{msg}</div>}
      </div>

      <div className="pay-method" role="radiogroup" aria-label="Metode pembayaran">
        {PAYMENTS.map((m) => (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={p.payment === m.value}
            className={p.payment === m.value ? 'active' : ''}
            onClick={() => p.setPayment(m.value)}
          >
            <i className={`fas ${m.icon}`}></i>{m.label}
          </button>
        ))}
      </div>

      <div className="cart-totals">
        <div className="total-line"><span>Subtotal</span><span>{formatIDR(p.totals.itemsSubtotal)}</span></div>
        {p.totals.itemDiscount > 0 && (
          <div className="total-line" style={{ color: 'var(--success)' }}>
            <span>Diskon Item</span><span>−{formatIDR(p.totals.itemDiscount)}</span>
          </div>
        )}
        {p.totals.voucherDiscount > 0 && (
          <div className="total-line" style={{ color: 'var(--success)' }}>
            <span>Voucher</span><span>−{formatIDR(p.totals.voucherDiscount)}</span>
          </div>
        )}
        <div className="total-line"><span>Pajak ({11}%)</span><span>{formatIDR(p.totals.tax)}</span></div>
        <div className="grand"><span>Total</span><span>{formatIDR(p.totals.grand)}</span></div>
      </div>

      <div className="cart-actions">
        <button type="button" className="btn-pay" disabled={p.cart.length === 0}>
          <i className="fas fa-credit-card"></i>
          Bayar {formatIDR(p.totals.grand)} ({PAYMENTS.find((m) => m.value === p.payment)?.label})
          <span style={{ marginLeft: 'auto', opacity: 0.8, fontSize: 10 }}>F9</span>
        </button>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary btn-sm" onClick={p.holdCart} disabled={p.cart.length === 0}>
            <i className="fas fa-pause"></i> Hold (F4)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={p.clearCart} disabled={p.cart.length === 0}>
            <i className="fas fa-rotate-left"></i> Reset (Esc)
          </button>
        </div>
      </div>
    </aside>
  );
};

export default CartPanel;
