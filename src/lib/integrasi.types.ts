/** Integrasi domain types (multi-tenant SaaS). */

export type IntegrationStatus = 'connected' | 'disconnected' | 'error' | 'pending';
export type IntegrationCategory =
  | 'payment' | 'delivery' | 'notification' | 'accounting' | 'marketplace'
  | 'ecommerce' | 'pos' | 'api';

export interface Integration {
  id: string;
  companyId: number;            // tenant
  provider: string;             // Midtrans, Xendit, dll
  category: IntegrationCategory;
  displayName: string;
  description: string;
  icon: string;                 // font-awesome class (fa-xxx)
  brandColor: string;           // hex
  status: IntegrationStatus;
  scope: 'company' | 'store';
  storeIds: string[];           // if scope === 'store'
  apiKeyMasked?: string;        // last4
  webhookUrl?: string;
  lastSyncAt?: string;          // ISO
  installedAt?: string;         // ISO
  // metadata
  meta: Array<{ key: string; value: string; sensitive?: boolean }>;
  docsUrl?: string;
}

export interface IntegrationCategoryMeta {
  key: IntegrationCategory;
  label: string;
  icon: string;
  desc: string;
}
