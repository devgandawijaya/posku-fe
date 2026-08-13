import type { Integration, IntegrationCategoryMeta } from './integrasi.types';

export const mockStores = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

export const CATEGORIES: IntegrationCategoryMeta[] = [
  { key: 'payment',      label: 'Payment Gateway', icon: 'fa-credit-card',     desc: 'Penerimaan pembayaran online & QRIS' },
  { key: 'delivery',     label: 'Delivery / Kurir', icon: 'fa-motorcycle',     desc: 'Pengiriman & layanan kurir' },
  { key: 'notification', label: 'Notification',     icon: 'fa-bell',           desc: 'Notifikasi WhatsApp, Email, SMS' },
  { key: 'accounting',   label: 'Accounting',       icon: 'fa-calculator',     desc: 'Sinkronisasi akuntansi' },
  { key: 'marketplace',  label: 'Marketplace',      icon: 'fa-shop',           desc: 'Shopee, Tokopedia, Lazada' },
  { key: 'ecommerce',    label: 'E-Commerce',       icon: 'fa-cart-shopping',  desc: 'Toko online & custom' },
  { key: 'pos',          label: 'POS / Hardware',   icon: 'fa-print',          desc: 'Printer, scanner, drawer' },
  { key: 'api',          label: 'External API',     icon: 'fa-plug',           desc: 'REST, Webhook, ERP' },
];

type Seed = Omit<Integration, 'id' | 'companyId'> & { id: string };

const build = (): Integration[] => {
  const list: Seed[] = [
    // === Payment ===
    { id: 'midtrans', provider: 'Midtrans', category: 'payment', displayName: 'Midtrans',
      description: 'Payment gateway: VA, e-wallet, kartu kredit, QRIS.',
      icon: 'fa-credit-card', brandColor: '#0066AE', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'SB-Mid-••••-3a7f', webhookUrl: 'https://api.posku.id/webhook/midtrans',
      lastSyncAt: '2026-07-15T08:24:00Z', installedAt: '2025-01-12T00:00:00Z',
      meta: [
        { key: 'Environment', value: 'Sandbox' },
        { key: 'Merchant ID', value: 'M-78912', sensitive: true },
        { key: 'Currency', value: 'IDR' },
      ], docsUrl: 'https://docs.midtrans.com' },
    { id: 'xendit', provider: 'Xendit', category: 'payment', displayName: 'Xendit',
      description: 'VA, e-wallet, kartu kredit, QRIS, cicilan.',
      icon: 'fa-credit-card', brandColor: '#1E1E1E', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'xnd_dep_••••_2b9c', webhookUrl: 'https://api.posku.id/webhook/xendit',
      lastSyncAt: '2026-07-15T08:24:00Z', installedAt: '2025-02-01T00:00:00Z',
      meta: [
        { key: 'Environment', value: 'Production' },
        { key: 'Public Key', value: 'xnd_pub_••••_a1b2' },
      ], docsUrl: 'https://docs.xendit.co' },
    { id: 'qris', provider: 'QRIS', category: 'payment', displayName: 'QRIS (BI)',
      description: 'Standar QRIS Bank Indonesia, semua dompet.',
      icon: 'fa-qrcode', brandColor: '#D32F2F', status: 'pending', scope: 'company', storeIds: [],
      meta: [
        { key: 'NMID', value: 'ID-2025-0091' },
        { key: 'Status Verifikasi', value: 'Menunggu dokumen' },
      ] },

    // === Delivery ===
    { id: 'gojek', provider: 'GoJek', category: 'delivery', displayName: 'GoJek Instant',
      description: 'Kurir same-day via GoJek Instant.',
      icon: 'fa-motorcycle', brandColor: '#00AA13', status: 'disconnected', scope: 'store', storeIds: ['t1', 't2'],
      meta: [{ key: 'API Key', value: 'Belum diisi' }, { key: 'Service', value: 'Instant' }] },
    { id: 'grab', provider: 'Grab', category: 'delivery', displayName: 'GrabExpress',
      description: 'Layanan kurir GrabExpress.',
      icon: 'fa-truck', brandColor: '#00B14F', status: 'error', scope: 'store', storeIds: ['t1'],
      apiKeyMasked: 'grab_••••_f4c1', lastSyncAt: '2026-07-10T03:00:00Z',
      meta: [{ key: 'Error', value: 'Token kedaluwarsa' }, { key: 'Action', value: 'Re-authenticate' }] },
    { id: 'lalamove', provider: 'Lalamove', category: 'delivery', displayName: 'Lalamove',
      description: 'Same-day delivery Lalamove.',
      icon: 'fa-van-shuttle', brandColor: '#FF0F0F', status: 'disconnected', scope: 'store', storeIds: [],
      meta: [{ key: 'Market', value: 'Jakarta, Bandung' }] },

    // === Notification ===
    { id: 'wa', provider: 'WhatsApp Business', category: 'notification', displayName: 'WhatsApp Business',
      description: 'Notifikasi & OTP via WhatsApp Business API.',
      icon: 'fa-whatsapp', brandColor: '#25D366', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'EAA••••zyx9', lastSyncAt: '2026-07-15T09:01:00Z',
      meta: [{ key: 'Sender', value: '+62 811-9000-1234' }, { key: 'Quota', value: '87% used' }] },
    { id: 'email', provider: 'Email SMTP', category: 'notification', displayName: 'Email (SMTP)',
      description: 'Outgoing mail via SMTP.',
      icon: 'fa-envelope', brandColor: '#EA4335', status: 'connected', scope: 'company', storeIds: [],
      meta: [{ key: 'Host', value: 'smtp.posku.id' }, { key: 'Port', value: '587' }] },
    { id: 'sms', provider: 'SMS Gateway', category: 'notification', displayName: 'SMS (Zenziva)',
      description: 'SMS notifikasi & OTP.',
      icon: 'fa-comment-sms', brandColor: '#F59E0B', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'Provider', value: 'Zenziva' }] },

    // === Accounting ===
    { id: 'accurate', provider: 'Accurate', category: 'accounting', displayName: 'Accurate Online',
      description: 'Sinkron chart of account, jurnal, invoice.',
      icon: 'fa-calculator', brandColor: '#1A6FBF', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'acc_••••_p1q2', lastSyncAt: '2026-07-15T02:00:00Z',
      meta: [{ key: 'Database', value: 'PT POSKU' }, { key: 'Sinkron', value: 'Harian 02:00' }] },
    { id: 'jurnal', provider: 'Jurnal', category: 'accounting', displayName: 'Jurnal (Mekari)',
      description: 'Akuntansi & inventory Mekari Jurnal.',
      icon: 'fa-book', brandColor: '#7C3AED', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'API', value: 'v3' }] },
    { id: 'mekari', provider: 'Mekari', category: 'accounting', displayName: 'Mekari (Talenta)',
      description: 'HR & payroll Mekari Talenta.',
      icon: 'fa-people-group', brandColor: '#9333EA', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'Modul', value: 'Payroll' }] },

    // === Marketplace ===
    { id: 'shopee', provider: 'Shopee', category: 'marketplace', displayName: 'Shopee Seller',
      description: 'Sinkron produk, stok, pesanan Shopee.',
      icon: 'fa-shop', brandColor: '#EE4D2D', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'shp_••••_m9n0', lastSyncAt: '2026-07-15T07:30:00Z',
      meta: [{ key: 'Shop ID', value: '88231' }, { key: 'Pesanan/hr', value: '24' }] },
    { id: 'tokped', provider: 'Tokopedia', category: 'marketplace', displayName: 'Tokopedia',
      description: 'Sinkron produk, stok, pesanan Tokopedia.',
      icon: 'fa-store', brandColor: '#42B549', status: 'connected', scope: 'company', storeIds: [],
      lastSyncAt: '2026-07-15T07:30:00Z',
      meta: [{ key: 'FSID', value: '11223' }] },
    { id: 'lazada', provider: 'Lazada', category: 'marketplace', displayName: 'Lazada',
      description: 'Sinkron produk, stok, pesanan Lazada.',
      icon: 'fa-cart-shopping', brandColor: '#0F146D', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'Region', value: 'ID' }] },

    // === E-Commerce ===
    { id: 'shopify', provider: 'Shopify', category: 'ecommerce', displayName: 'Shopify',
      description: 'Toko online Shopify, sinkron produk & order.',
      icon: 'fa-bag-shopping', brandColor: '#7AB55C', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'Store', value: 'posku.myshopify.com' }] },
    { id: 'woo', provider: 'WooCommerce', category: 'ecommerce', displayName: 'WooCommerce',
      description: 'WordPress + WooCommerce integration.',
      icon: 'fa-wordpress', brandColor: '#7F54B3', status: 'disconnected', scope: 'store', storeIds: ['t1'],
      meta: [{ key: 'Site', value: 'toko.posku.id' }] },

    // === POS / Hardware ===
    { id: 'printer', provider: 'Printer (ESC/POS)', category: 'pos', displayName: 'Printer Struk',
      description: 'Printer thermal ESC/POS (Epson, Brother).',
      icon: 'fa-print', brandColor: '#0EA5E9', status: 'connected', scope: 'store', storeIds: ['t1', 't2', 't3', 't4'],
      lastSyncAt: '2026-07-15T08:00:00Z',
      meta: [{ key: 'Vendor', value: 'Epson TM-T82' }, { key: 'Connected', value: '4/4 device' }] },
    { id: 'scanner', provider: 'Barcode Scanner', category: 'pos', displayName: 'Barcode Scanner',
      description: 'Scanner USB/Bluetooth, semua merk.',
      icon: 'fa-barcode', brandColor: '#06B6D4', status: 'connected', scope: 'store', storeIds: ['t1', 't2', 't3', 't4'],
      meta: [{ key: 'Mode', value: 'HID' }] },
    { id: 'drawer', provider: 'Cash Drawer', category: 'pos', displayName: 'Cash Drawer',
      description: 'Cash drawer otomatis via RJ11 printer.',
      icon: 'fa-cash-register', brandColor: '#10B981', status: 'connected', scope: 'store', storeIds: ['t1', 't2'],
      meta: [{ key: 'Trigger', value: 'Auto on payment' }] },
    { id: 'cdisplay', provider: 'Customer Display', category: 'pos', displayName: 'Customer Display',
      description: 'Display dual monitor / VFD untuk pelanggan.',
      icon: 'fa-tv', brandColor: '#8B5CF6', status: 'disconnected', scope: 'store', storeIds: [],
      meta: [{ key: 'Port', value: 'USB / HDMI' }] },

    // === API / External ===
    { id: 'rest', provider: 'REST API', category: 'api', displayName: 'REST API',
      description: 'Public REST API untuk partner.',
      icon: 'fa-code', brandColor: '#059669', status: 'connected', scope: 'company', storeIds: [],
      apiKeyMasked: 'pk_live_••••_4t8z',
      meta: [{ key: 'Rate limit', value: '1000 req/min' }, { key: 'Version', value: 'v2' }] },
    { id: 'webhook', provider: 'Webhook Outbound', category: 'api', displayName: 'Webhook',
      description: 'Outbound webhook event-driven.',
      icon: 'fa-arrow-right-arrow-left', brandColor: '#F97316', status: 'connected', scope: 'company', storeIds: [],
      meta: [{ key: 'Events', value: '8 jenis' }] },
    { id: 'erp', provider: 'ERP Internal', category: 'api', displayName: 'ERP Internal',
      description: 'Sistem internal perusahaan (SAP, Oracle, Odoo).',
      icon: 'fa-server', brandColor: '#475569', status: 'disconnected', scope: 'company', storeIds: [],
      meta: [{ key: 'Tipe', value: 'Odoo 17' }] },
  ];

  return list.map((s) => ({ ...s, companyId: 1 } as Integration));
};

export const mockIntegrations: Integration[] = build();
