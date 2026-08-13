import type { Product, Voucher, HoldOrder, ShiftInfo } from './kasir.types';

const categories = ['Kopi', 'Teh', 'Minuman', 'Makanan', 'Snack', 'ATK'];
const icons = ['fa-mug-hot', 'fa-leaf', 'fa-glass-water', 'fa-bowl-rice', 'fa-cookie-bite', 'fa-pen'];

const seed = (n: number) => {
  const items: Product[] = [];
  for (let i = 1; i <= n; i++) {
    const cat = categories[i % categories.length];
    const price = 5_000 + ((i * 7_321) % 80_000);
    const stock = (i * 13) % 90;
    const isPromo = i % 11 === 0;
    items.push({
      id: `P${String(i).padStart(4, '0')}`,
      sku: `SKU${String(i).padStart(5, '0')}`,
      barcode: `89910${String(1000000 + i).slice(-7)}`,
      name: `${cat === 'Kopi' ? 'Kopi' : cat === 'Teh' ? 'Teh' : cat === 'Makanan' ? 'Nasi' : cat === 'Snack' ? 'Snack' : cat === 'ATK' ? 'Buku' : 'Soda'} ${['Luwak','Robusta','Arabika','Sachet','Original','Premium','Spesial','Manis','Panas','Dingin'][i % 10]} ${i}`,
      category: cat,
      price,
      stock,
      icon: icons[i % icons.length],
      promo: isPromo ? { label: i % 22 === 0 ? 'Buy 1 Get 1' : `Hemat ${10 + (i % 30)}%`, pct: 10 + (i % 30) } : null,
      status: stock === 0 ? 'out' : stock < 10 ? 'low' : 'active',
    });
  }
  return items;
};

export const mockProducts: Product[] = seed(96);

export const mockCategories = ['Semua', ...categories];

export const mockVouchers: Voucher[] = [
  { code: 'HEMAT10',  label: 'Diskon 10%',  type: 'percent', value: 10, minSpend: 50_000 },
  { code: 'NASI15',   label: 'Diskon Rp 15.000', type: 'amount', value: 15_000, minSpend: 100_000 },
  { code: 'MEMBER20', label: 'Member 20%',  type: 'percent', value: 20, minSpend: 75_000 },
];

export const mockHoldOrders: HoldOrder[] = [
  { id: 'INV-2041', customer: 'Budi Santoso', cashier: 'Ahmad Rizal', itemCount: 3, total: 86_000,  savedAt: '13 menit lalu' },
  { id: 'INV-2040', customer: 'Dewi Lestari', cashier: 'Ahmad Rizal', itemCount: 1, total: 32_000,  savedAt: '24 menit lalu' },
  { id: 'INV-2039', customer: '—',             cashier: 'Siti Nurhaliza', itemCount: 5, total: 142_000, savedAt: '41 menit lalu' },
];

export const mockShift: ShiftInfo = {
  id: 'S-1041',
  store: 'Toko Pusat',
  cashier: 'Ahmad Rizal',
  openedAt: '07:30',
  invoiceNo: 'INV-2042',
};
