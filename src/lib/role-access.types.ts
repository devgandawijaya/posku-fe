/** Role & Access domain types (multi-tenant SaaS). */

export type RoleStatus = 'aktif' | 'nonaktif';
export type RoleScope = 'company' | 'store';

export type Action =
  | 'view' | 'create' | 'edit' | 'delete'
  | 'approve' | 'export' | 'print' | 'void'
  | 'assign' | 'toggle' | 'refund';

export type ModuleKey =
  | 'dashboard' | 'kasir' | 'produk' | 'kategori' | 'stok'
  | 'pelanggan' | 'supplier' | 'outlet' | 'laporan_penjualan'
  | 'laporan_stok' | 'laporan_keuangan' | 'role_akses' | 'integrasi';

export interface PermissionMatrix {
  [module: string]: Partial<Record<Action, boolean>>;
}

export interface Role {
  id: string;
  companyId: number;            // tenant
  name: string;
  description?: string;
  scope: RoleScope;             // company-wide vs per-store
  status: RoleStatus;
  isSystem: boolean;            // built-in (owner) -> tidak bisa dihapus
  permissions: PermissionMatrix;
  userCount: number;            // denormalized
  storeIds: string[];           // if scope === 'store', daftar outlet yg boleh diakses
  createdAt: string;            // ISO
}

export interface User {
  id: string;
  companyId: number;
  name: string;
  username: string;
  email: string;
  roleId: string;
  storeIds: string[];           // 1 user bisa multi-outlet
  status: 'aktif' | 'nonaktif';
  lastLoginAt?: string;
  createdAt: string;
}

export type AuditAction =
  | 'role_create' | 'role_update' | 'role_delete' | 'role_toggle'
  | 'permission_change' | 'user_assign' | 'user_unassign'
  | 'store_assign' | 'store_unassign';

export interface AuditEntry {
  id: string;
  companyId: number;
  actorName: string;
  action: AuditAction;
  target: string;               // nama role / user
  detail: string;
  at: string;                   // ISO
}
