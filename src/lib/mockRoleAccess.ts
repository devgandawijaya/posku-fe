import type { Role, User, AuditEntry, Action, ModuleKey } from './role-access.types';

export const mockStores = [
  { id: 't1', name: 'Toko Pusat' },
  { id: 't2', name: 'Cabang Utara' },
  { id: 't3', name: 'Cabang Selatan' },
  { id: 't4', name: 'Cabang Barat' },
];

export const MODULES: Array<{ key: ModuleKey; label: string; icon: string }> = [
  { key: 'dashboard',          label: 'Dashboard',          icon: 'fa-gauge' },
  { key: 'kasir',              label: 'Kasir',              icon: 'fa-cash-register' },
  { key: 'produk',             label: 'Produk',             icon: 'fa-box' },
  { key: 'kategori',           label: 'Kategori',           icon: 'fa-tags' },
  { key: 'stok',               label: 'Stok',               icon: 'fa-warehouse' },
  { key: 'pelanggan',          label: 'Pelanggan',          icon: 'fa-users' },
  { key: 'supplier',           label: 'Supplier',           icon: 'fa-truck' },
  { key: 'outlet',             label: 'Outlet',             icon: 'fa-store' },
  { key: 'laporan_penjualan',  label: 'Laporan Penjualan',  icon: 'fa-chart-line' },
  { key: 'laporan_stok',       label: 'Laporan Stok',       icon: 'fa-boxes-stacked' },
  { key: 'laporan_keuangan',   label: 'Laporan Keuangan',   icon: 'fa-wallet' },
  { key: 'role_akses',         label: 'Role & Akses',       icon: 'fa-user-shield' },
  { key: 'integrasi',          label: 'Integrasi',          icon: 'fa-plug' },
];

export const ACTIONS: Array<{ key: Action; label: string; critical?: boolean }> = [
  { key: 'view',    label: 'View' },
  { key: 'create',  label: 'Create' },
  { key: 'edit',    label: 'Edit' },
  { key: 'delete',  label: 'Delete' },
  { key: 'approve', label: 'Approve', critical: true },
  { key: 'export',  label: 'Export' },
  { key: 'print',   label: 'Print' },
  { key: 'void',    label: 'Void',   critical: true },
  { key: 'refund',  label: 'Refund', critical: true },
  { key: 'assign',  label: 'Assign' },
  { key: 'toggle',  label: 'Toggle' },
];

const allTrue = (): Role['permissions'] => {
  const out: Role['permissions'] = {};
  for (const m of MODULES) {
    out[m.key] = {};
    for (const a of ACTIONS) out[m.key]![a.key] = true;
  }
  return out;
};

const only = (...keys: Array<[ModuleKey, Action[]]>): Role['permissions'] => {
  const out: Role['permissions'] = {};
  for (const m of MODULES) out[m.key] = {};
  for (const [mk, aks] of keys) {
    out[mk] = {};
    for (const a of aks) out[mk]![a] = true;
  }
  return out;
};

const buildRoles = (): Role[] => ([
  {
    id: 'role-owner',
    companyId: 1,
    name: 'Owner',
    description: 'Akses penuh seluruh tenant, tidak dapat dihapus.',
    scope: 'company',
    status: 'aktif',
    isSystem: true,
    permissions: allTrue(),
    userCount: 1,
    storeIds: [],
    createdAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: 'role-admin',
    companyId: 1,
    name: 'Admin',
    description: 'Akses penuh kecuali role & integrasi.',
    scope: 'company',
    status: 'aktif',
    isSystem: false,
    permissions: only(
      ['dashboard',         ['view']],
      ['kasir',             ['view', 'create', 'edit', 'void', 'refund']],
      ['produk',            ['view', 'create', 'edit', 'delete', 'export']],
      ['kategori',          ['view', 'create', 'edit', 'delete']],
      ['stok',              ['view', 'edit', 'export']],
      ['pelanggan',         ['view', 'create', 'edit', 'delete', 'export']],
      ['supplier',          ['view', 'create', 'edit', 'delete', 'assign', 'toggle', 'export']],
      ['outlet',            ['view', 'edit', 'toggle', 'export']],
      ['laporan_penjualan', ['view', 'export', 'print']],
      ['laporan_stok',      ['view', 'export', 'print']],
      ['laporan_keuangan',  ['view', 'export', 'print']],
    ),
    userCount: 2,
    storeIds: [],
    createdAt: '2024-02-01T00:00:00.000Z',
  },
  {
    id: 'role-manager',
    companyId: 1,
    name: 'Manager Toko',
    description: 'Manajemen operasional di outlet yang di-assign.',
    scope: 'store',
    status: 'aktif',
    isSystem: false,
    permissions: only(
      ['dashboard',         ['view']],
      ['kasir',             ['view', 'edit', 'void', 'refund']],
      ['produk',            ['view', 'edit']],
      ['stok',              ['view', 'edit']],
      ['pelanggan',         ['view', 'create', 'edit']],
      ['supplier',          ['view', 'assign']],
      ['laporan_penjualan', ['view', 'export', 'print']],
    ),
    userCount: 5,
    storeIds: ['t1', 't2', 't3'],
    createdAt: '2024-02-10T00:00:00.000Z',
  },
  {
    id: 'role-kasir',
    companyId: 1,
    name: 'Kasir',
    description: 'Hanya transaksi kasir & lihat produk/pelanggan.',
    scope: 'store',
    status: 'aktif',
    isSystem: false,
    permissions: only(
      ['kasir',      ['view', 'create']],
      ['produk',     ['view']],
      ['pelanggan',  ['view', 'create']],
      ['dashboard',  ['view']],
    ),
    userCount: 14,
    storeIds: ['t1', 't2', 't3', 't4'],
    createdAt: '2024-03-01T00:00:00.000Z',
  },
  {
    id: 'role-gudang',
    companyId: 1,
    name: 'Staf Gudang',
    description: 'Khusus manajemen stok masuk/keluar.',
    scope: 'store',
    status: 'aktif',
    isSystem: false,
    permissions: only(
      ['stok',      ['view', 'edit', 'export']],
      ['produk',    ['view']],
      ['supplier',  ['view']],
      ['dashboard', ['view']],
    ),
    userCount: 3,
    storeIds: ['t1', 't3'],
    createdAt: '2024-03-15T00:00:00.000Z',
  },
  {
    id: 'role-audit',
    companyId: 1,
    name: 'Auditor (Nonaktif)',
    description: 'Read-only, dormant.',
    scope: 'company',
    status: 'nonaktif',
    isSystem: false,
    permissions: only(
      ['laporan_penjualan', ['view', 'export']],
      ['laporan_stok',      ['view', 'export']],
      ['laporan_keuangan',  ['view', 'export']],
    ),
    userCount: 0,
    storeIds: [],
    createdAt: '2024-04-01T00:00:00.000Z',
  },
]);

const NAME_POOL = [
  'Ahmad Rizal', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari',
  'Joko Pramono', 'Rina Wati', 'Andi Wijaya', 'Maya Sari',
  'Dian Pratama', 'Yusuf Hidayat', 'Lia Anggraeni', 'Hendra Gunawan',
  'Putri Maharani', 'Rizky Pratama', 'Nanda Putri', 'Bayu Setiawan',
  'Citra Lestari', 'Doni Saputra', 'Eka Wulandari', 'Fajar Nugroho',
  'Gita Pertiwi', 'Hadi Pranata', 'Indah Permata', 'Jaka T',
  'Kartika Sari', 'Lutfi R', 'Mira H', 'Nanda K', 'Bayu S', 'Citra L',
];


const buildUsers = (roles: Role[]): User[] => {
  const out: User[] = [];
  let i = 0;
  // 1 user tanpa role
  out.push({
    id: `U-${String(++i).padStart(4, '0')}`,
    companyId: 1,
    name: 'User Orphan',
    username: 'orphan',
    email: 'orphan@posku.id',
    roleId: '',
    storeIds: ['t1'],
    status: 'aktif',
    createdAt: '2025-01-01T00:00:00.000Z',
  });
  // distribusi per role
  const targets: Array<[string, number, string[]]> = [
    ['role-owner',  1, []],
    ['role-admin',  2, []],
    ['role-manager', 5, ['t1', 't2']],
    ['role-kasir',  14, ['t1', 't2', 't3', 't4']],
    ['role-gudang',  3, ['t1', 't3']],
  ];
  for (const [rid, n, stores] of targets) {
    for (let k = 0; k < n; k++) {
      const name = NAME_POOL[(i + k) % NAME_POOL.length];
      const userStores = stores.length === 0 ? [] : stores.slice(0, 1 + (k % stores.length));
      out.push({
        id: `U-${String(++i).padStart(4, '0')}`,
        companyId: 1,
        name,
        username: name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '') + k,
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@posku.id`,
        roleId: rid,
        storeIds: userStores,
        status: (k % 9 === 8) ? 'nonaktif' : 'aktif',
        lastLoginAt: new Date(Date.UTC(2026, 6, 1 + ((i + k) % 28))).toISOString(),
        createdAt: new Date(Date.UTC(2025, (i + k) % 12, 1 + ((i + k) % 27))).toISOString(),
      });
    }
  }
  // sync denormalized count
  for (const r of roles) r.userCount = out.filter((u) => u.roleId === r.id).length;
  return out;
};

const roles = buildRoles();
const users = buildUsers(roles);

const buildAudit = (): AuditEntry[] => {
  const out: AuditEntry[] = [];
  const acts: Array<[string, string, string]> = [
    ['role_create',        'Owner',          'Buat role "Admin" dengan 6 modul'],
    ['permission_change',  'Owner',          'Aktifkan "void" di role Kasir'],
    ['user_assign',        'Admin',          'Assign user "rina.wati" ke role Manager Toko'],
    ['store_assign',       'Admin',          'Assign Manager "budi.s" ke Cabang Utara'],
    ['role_update',        'Owner',          'Update deskripsi role "Staf Gudang"'],
    ['permission_change',  'Owner',          'Nonaktifkan "delete" Produk untuk Kasir'],
    ['role_toggle',        'Owner',          'Nonaktifkan role "Auditor"'],
    ['user_unassign',      'Admin',          'Unassign user "hendra.g" dari role Manager'],
    ['store_unassign',     'Admin',          'Cabang Selatan dilepas dari Manager "rina.w"'],
    ['role_create',        'Owner',          'Buat role "Auditor" dengan 3 modul read-only'],
  ];
  for (let i = 0; i < acts.length; i++) {
    const [a, actor, detail] = acts[i];
    out.push({
      id: `A-${String(i + 1).padStart(4, '0')}`,
      companyId: 1,
      actorName: actor,
      action: a as AuditEntry['action'],
      target: 'â€”',
      detail,
      at: new Date(Date.UTC(2026, 6, 28 - i, 10 + (i % 8))).toISOString(),
    });
  }
  return out;
};

export const mockRoles: Role[] = roles;
export const mockUsers: User[] = users;
export const mockAudit: AuditEntry[] = buildAudit();
