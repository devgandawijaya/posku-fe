import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { storageService } from '../services/storage.service';

/**
 * Navbar — top bar with mega menus, search, notifications, profile.
 * Responsive: collapses search and profile text on small screens.
 */
interface NavbarProps {
  onMenuToggle?: () => void;
}

interface MenuItem { path: string; label: string; desc: string; icon: string; tone: string; }
interface MenuColumn { title: string; icon: string; items: MenuItem[]; }

const megaMenus: Record<string, MenuColumn[]> = {
  operasional: [
    {
      title: 'Kasir & Transaksi', icon: 'fa-cash-register',
      items: [
        { path: '/kasir-baru',        label: 'Kasir Baru',        desc: 'Mulai transaksi baru',   icon: 'fa-plus',         tone: 'bg-emerald' },
        { path: '/riwayat-transaksi', label: 'Riwayat Transaksi', desc: 'Lihat semua transaksi',  icon: 'fa-list-alt',     tone: 'bg-teal' },
        { path: '/retur-refund',      label: 'Retur & Refund',    desc: 'Kelola pengembalian',    icon: 'fa-undo',         tone: 'bg-amber' },
      ],
    },
    {
      title: 'Stok & Produk', icon: 'fa-boxes',
      items: [
        { path: '/tambah-produk', label: 'Tambah Produk', desc: 'Produk baru',           icon: 'fa-plus-circle', tone: 'bg-green' },
        { path: '/daftar-produk', label: 'Daftar Produk', desc: 'Semua produk',          icon: 'fa-box',         tone: 'bg-blue' },
        { path: '/kategori',      label: 'Kategori',      desc: 'Kelompokkan produk',    icon: 'fa-tags',        tone: 'bg-indigo' },
        { path: '/manage-stok',   label: 'Manage Stok',   desc: 'Inventori & pergerakan', icon: 'fa-warehouse',  tone: 'bg-cyan' },
      ],
    },
    {
      title: 'Laporan', icon: 'fa-chart-line',
      items: [
        { path: '/laporan-penjualan', label: 'Penjualan', desc: 'Grafik & analitik',  icon: 'fa-chart-bar', tone: 'bg-green' },
        { path: '/laporan-stok',      label: 'Stok',      desc: 'Pergerakan barang',  icon: 'fa-boxes',     tone: 'bg-amber' },
        { path: '/laporan-keuangan',  label: 'Keuangan',  desc: 'Laba rugi',          icon: 'fa-wallet',    tone: 'bg-purple' },
      ],
    },
  ],
  pengaturan: [
    {
      title: 'Master Data', icon: 'fa-database',
      items: [
        { path: '/pelanggan', label: 'Pelanggan', desc: 'Manajemen pelanggan', icon: 'fa-users', tone: 'bg-emerald' },
        { path: '/supplier',  label: 'Supplier',  desc: 'Manajemen supplier',  icon: 'fa-truck', tone: 'bg-blue' },
      ],
    },
    {
      title: 'Sistem', icon: 'fa-sliders',
      items: [
        { path: '/outlet',     label: 'Outlet',      desc: 'Cabang & toko',    icon: 'fa-store',       tone: 'bg-teal' },
        { path: '/role-akses', label: 'Role & Akses', desc: 'Permission user',  icon: 'fa-user-shield', tone: 'bg-indigo' },
        { path: '/integrasi',  label: 'Integrasi',   desc: 'Koneksi pihak 3',  icon: 'fa-plug',        tone: 'bg-purple' },
      ],
    },
    {
      title: 'Akun', icon: 'fa-user',
      items: [
        { path: '/profile', label: 'Profil', desc: 'Akun saya',   icon: 'fa-id-badge', tone: 'bg-cyan' },
        { path: '/logout',  label: 'Keluar', desc: 'Akhiri sesi', icon: 'fa-sign-out', tone: 'bg-red' },
      ],
    },
  ],
};

const navMenuNames: Array<{ key: keyof typeof megaMenus; label: string }> = [
  { key: 'operasional', label: 'Operasional' },
  { key: 'pengaturan',  label: 'Pengaturan' },
];

export const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close menu on outside click.
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleMenu = (name: string) => setActiveMenu((cur) => (cur === name ? null : name));
  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) return;
    navigate(`/daftar-produk?q=${encodeURIComponent(q)}`);
    setSearchValue('');
  };

  const employee = storageService.getEmployee();
  const initials = (employee?.name || 'A').slice(0, 1).toUpperCase();

  const onLogout = () => {
    storageService.clearAuth();
    navigate('/login');
  };

  return (
    <nav className="navbar" ref={menuRef}>
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Buka menu">
          <i className="fas fa-bars"></i>
        </button>

        <Link to="/dashboard" className="navbar-logo">
          <i className="fas fa-store"></i>
          <span>POSKU</span>
        </Link>

        {navMenuNames.map((m) => (
          <div className="mega-menu-wrapper" key={m.key}>
            <button
              className={`mega-menu-trigger ${activeMenu === m.key ? 'active' : ''}`}
              onClick={() => toggleMenu(m.key)}
              aria-expanded={activeMenu === m.key}
            >
              <span>{m.label}</span>
              <i className={`fas fa-chevron-${activeMenu === m.key ? 'up' : 'down'}`}></i>
            </button>

            {activeMenu === m.key && (
              <div className="mega-menu-dropdown">
                <div className="mega-menu-content">
                  {megaMenus[m.key].map((col) => (
                    <div className="mega-menu-column" key={col.title}>
                      <h4 className="mega-menu-title">
                        <i className={`fas ${col.icon}`}></i> {col.title}
                      </h4>
                      <ul className="mega-menu-list">
                        {col.items.map((it) => (
                          <li key={it.path}>
                            <Link to={it.path} className="mega-menu-item">
                              <span className={`icon-bg icon-bg-sm ${it.tone}`}>
                                <i className={`fas ${it.icon}`}></i>
                              </span>
                              <span className="mega-menu-text">
                                <span className="mega-menu-label">{it.label}</span>
                                <span className="mega-menu-desc">{it.desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        <form className="navbar-search" onSubmit={onSearchSubmit} role="search">
          <i className="fas fa-search"></i>
          <input
            ref={searchRef}
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Cari produk, transaksi..."
          />
        </form>
      </div>

      <div className="navbar-right">
        <button
          className="navbar-icon-btn only-mobile"
          onClick={() => searchRef.current?.focus()}
          aria-label="Cari"
        >
          <i className="fas fa-search"></i>
        </button>

        <button className="navbar-icon-btn" aria-label="Notifikasi">
          <i className="fas fa-bell"></i>
          <span className="notification-badge">3</span>
        </button>

        <div className="user-menu-wrapper">
          <button
            className={`navbar-profile ${activeMenu === 'user' ? 'active' : ''}`}
            onClick={() => toggleMenu('user')}
            aria-expanded={activeMenu === 'user'}
          >
            <span className="profile-avatar">{initials}</span>
            <span className="profile-info">
              <span className="profile-name">{employee?.name || 'Admin'}</span>
              <span className="profile-role">{employee?.role || 'Administrator'}</span>
            </span>
            <i className={`fas fa-chevron-${activeMenu === 'user' ? 'up' : 'down'} profile-chevron`}></i>
          </button>

          {activeMenu === 'user' && (
            <div className="user-menu-dropdown">
              <div className="user-menu-header">
                <span className="user-menu-avatar">{initials}</span>
                <div className="user-menu-info">
                  <span className="user-menu-name">{employee?.name || 'Admin'}</span>
                  <span className="user-menu-email">{employee?.username || 'admin@posku.id'}</span>
                </div>
              </div>
              <div className="user-menu-divider"></div>
              <ul className="user-menu-list">
                <li><Link to="/profile"  className="user-menu-item"><i className="fas fa-user"></i> Profil Saya</Link></li>
                <li><Link to="/outlet"    className="user-menu-item"><i className="fas fa-store"></i> Outlet</Link></li>
                <li><Link to="/integrasi" className="user-menu-item"><i className="fas fa-plug"></i> Integrasi</Link></li>
                <li>
                  <button type="button" className="user-menu-item logout" onClick={onLogout} style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left' }}>
                    <i className="fas fa-sign-out-alt"></i> Keluar
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
