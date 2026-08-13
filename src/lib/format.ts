/** Core formatting helpers — no deps, no React. */

export const formatIDR = (n: number, opts: { compact?: boolean } = {}): string => {
  if (n == null || isNaN(n)) return 'Rp 0';
  if (opts.compact && Math.abs(n) >= 1_000_000) {
    return n < 0
      ? `-Rp ${(Math.abs(n) / 1_000_000).toFixed(1)}jt`
      : `Rp ${(n / 1_000_000).toFixed(1)}jt`;
  }
  return `Rp ${Math.round(n).toLocaleString('id-ID')}`;
};

export const formatNumber = (n: number): string =>
  (n ?? 0).toLocaleString('id-ID');

export const formatPercent = (n: number, digits = 1): string =>
  `${n >= 0 ? '+' : ''}${n.toFixed(digits)}%`;

export const formatTime = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const relativeTime = (iso: string): string => {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return `${Math.floor(diff)} detik lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return `${Math.floor(diff / 86400)} hari lalu`;
};

export const classNames = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(' ');
