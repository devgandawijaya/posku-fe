import type { Return, RApprovalStep, RItem, RReason, RStatus, RStockFate } from './retur.types';

const STORES = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];
const SHIFTS = ['S-1041', 'S-1042', 'S-1040'];
const CASHIERS = ['Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari'];
const CUSTOMERS = ['Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari', 'Joko Pramono', 'Rina Wati'];
const REASONS: RReason[] = ['damaged', 'wrong-item', 'not-as-described', 'expired', 'changed-mind', 'other'];
const STATUSES: RStatus[] = ['pending', 'pending', 'approved', 'processing', 'completed', 'rejected'];
const PAYMENTS: Return['originPayment'][] = ['cash', 'qris', 'debit', 'credit', 'ewallet'];
const FATES: RStockFate[] = ['restock', 'qc', 'damaged', 'supplier'];
const PRODUCTS = [
  { sku: 'SKU00001', name: 'Kopi Luwak Original', price: 45000 },
  { sku: 'SKU00002', name: 'Kopi Robusta 250g',   price: 35000 },
  { sku: 'SKU00003', name: 'Kopi Arabika 250g',   price: 40000 },
  { sku: 'SKU00004', name: 'Teh Hijau Celup',     price: 25000 },
  { sku: 'SKU00005', name: 'Kopi Susu Botol',     price: 30000 },
  { sku: 'SKU00006', name: 'Teh Melati',          price: 22000 },
];

const pick = <T,>(arr: T[], i: number): T => arr[i % arr.length];

const buildApproval = (status: RStatus, cashier: string, supervisor: string, manager: string, at: string): RApprovalStep[] => {
  const kasir: RApprovalStep = { role: 'Kasir',      name: cashier,     status: 'done', ts: at, note: 'Mengajukan retur' };
  const sup:   RApprovalStep = { role: 'Supervisor', name: supervisor,  status: status === 'pending' ? 'current' : status === 'rejected' ? 'rejected' : 'done', ts: status === 'pending' ? undefined : at, note: status === 'rejected' ? 'Bukti foto tidak valid' : 'Barang diverifikasi' };
  const mgr:   RApprovalStep = { role: 'Manager',    name: manager,     status: status === 'completed' || status === 'processing' ? 'done' : status === 'rejected' ? 'rejected' : status === 'pending' ? 'pending' : status === 'approved' ? 'current' : 'pending', ts: status === 'completed' ? at : undefined, note: status === 'completed' ? 'Refund dicairkan' : undefined };
  return [kasir, sup, mgr];
};

const build = (): Return[] => {
  const list: Return[] = [];
  for (let i = 0; i < 26; i++) {
    const date = new Date(Date.UTC(2026, 6, 28 + (i % 8), 7 + (i % 12), (i * 7) % 60)).toISOString();
    const store = pick(STORES, i);
    const shift = pick(SHIFTS, i);
    const cashier = pick(CASHIERS, i);
    const customer = pick(CUSTOMERS, i + 1);
    const reason = pick(REASONS, i);
    const status = pick(STATUSES, i + 2);
    const pay = pick(PAYMENTS, i + 3);

    const items: RItem[] = Array.from({ length: 1 + (i % 3) }, (_, k) => {
      const p = pick(PRODUCTS, i + k);
      return { sku: p.sku, name: p.name, qty: 1 + ((i + k) % 3), price: p.price, fate: pick(FATES, i + k) };
    });
    const total = items.reduce((a, x) => a + x.price * x.qty, 0);

    const supervisor = 'Andi Wijaya';
    const manager = 'Dewi Lestari';

    list.push({
      id: `RET-${String(2000 + i).padStart(5, '0')}`,
      date,
      store: store.name,
      storeId: store.id,
      shift,
      cashier,
      customer,
      originInvoice: `INV-${String(2030 + i).padStart(5, '0')}`,
      originPayment: pay,
      items,
      total,
      reason,
      reasonNote: i % 5 === 0 ? 'Customer melampirkan foto produk' : undefined,
      status,
      approval: buildApproval(status, cashier, supervisor, manager, date),
      qcNote: status === 'completed' ? 'Segel utuh, layak jual kembali' : undefined,
      restockAt: status === 'completed' ? date : undefined,
    });
  }
  return list;
};

export const mockReturns: Return[] = build();
export const mockStores = STORES;
export const mockShifts = SHIFTS;
export const mockCashiers = CASHIERS;
