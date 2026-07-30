import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/**
 * Navbar Component
 * - Logo, Mega Menus, search bar, notification, user profile mega menu
 */
interface NavbarProps {
  onMenuToggle?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setActiveMenu(null);
  }, [location]);

  const toggleMenu = (menuName: string) => {
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };

  // Mock user data
  const employee = { name: 'Admin', role: 'Administrator' };

  return (
    <nav className="navbar" ref={menuRef}>
      <div className="navbar-left">
        {/* Mobile menu toggle */}
        <button className="menu-toggle" onClick={onMenuToggle}>
          <i className="fas fa-bars"></i>
        </button>
        
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          <i className="fas fa-store"></i>
          <span>POSKU</span>
        </Link>

        {/* Mega Menu 1: Operasional */}
        <div className="mega-menu-wrapper">
          <button 
            className={`mega-menu-trigger ${activeMenu === 'operasional' ? 'active' : ''}`}
            onClick={() => toggleMenu('operasional')}
          >
            <span>Operasional</span>
            <i className={`fas fa-chevron-${activeMenu === 'operasional' ? 'up' : 'down'}`}></i>
          </button>
          
          {activeMenu === 'operasional' && (
            <div className="mega-menu-dropdown animate-fade-in">
              <div className="mega-menu-content">
                {/* Column 1: Kasir & Transaksi */}
                <div className="mega-menu-column">
                  <h4 className="mega-menu-title">
                    <i className="fas fa-cash-register"></i> Kasir & Transaksi
                  </h4>
                  <ul className="mega-menu-list">
                    <li>
                      <Link to="/kasir-baru" className="mega-menu-item">
                        <div className="mega-menu-icon bg-blue">
                          <i className="fas fa-plus"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Kasir Baru</span>
                          <span className="mega-menu-desc">Mulai transaksi baru</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/riwayat-transaksi" className="mega-menu-item">
                        <div className="mega-menu-icon bg-green">
                          <i className="fas fa-list-alt"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Riwayat Transaksi</span>
                          <span className="mega-menu-desc">Lihat semua transaksi</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/retur-refund" className="mega-menu-item">
                        <div className="mega-menu-icon bg-orange">
                          <i className="fas fa-undo"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Retur & Refund</span>
                          <span className="mega-menu-desc">Kelola pengembalian</span>
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Column 2: Stok & Produk */}
                <div className="mega-menu-column">
                  <h4 className="mega-menu-title">
                    <i className="fas fa-boxes"></i> Stok & Produk
                  </h4>
                  <ul className="mega-menu-list">
                    <li>
                      <Link to="/tambah-produk" className="mega-menu-item">
                        <div className="mega-menu-icon bg-purple">
                          <i className="fas fa-plus-circle"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Tambah Produk</span>
                          <span className="mega-menu-desc">Tambah item baru</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/daftar-produk" className="mega-menu-item">
                        <div className="mega-menu-icon bg-teal">
                          <i className="fas fa-list"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Daftar Produk</span>
                          <span className="mega-menu-desc">Lihat semua produk</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/kategori" className="mega-menu-item">
                        <div className="mega-menu-icon bg-pink">
                          <i className="fas fa-tags"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Kategori</span>
                          <span className="mega-menu-desc">Kelola kategori</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/manage-stok" className="mega-menu-item">
                        <div className="mega-menu-icon bg-indigo">
                          <i className="fas fa-warehouse"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Manage Stok</span>
                          <span className="mega-menu-desc">Kontrol inventori</span>
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Pelanggan & Supplier */}
                <div className="mega-menu-column">
                  <h4 className="mega-menu-title">
                    <i className="fas fa-users"></i> Pelanggan & Supplier
                  </h4>
                  <ul className="mega-menu-list">
                    <li>
                      <Link to="/pelanggan" className="mega-menu-item">
                        <div className="mega-menu-icon bg-cyan">
                          <i className="fas fa-user-friends"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Pelanggan</span>
                          <span className="mega-menu-desc">Kelola pelanggan</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/supplier" className="mega-menu-item">
                        <div className="mega-menu-icon bg-amber">
                          <i className="fas fa-truck"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Supplier</span>
                          <span className="mega-menu-desc">Kelola supplier</span>
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mega Menu 2: Analisis & Pengaturan */}
        <div className="mega-menu-wrapper">
          <button 
            className={`mega-menu-trigger ${activeMenu === 'analisis' ? 'active' : ''}`}
            onClick={() => toggleMenu('analisis')}
          >
            <span>Analisis & Pengaturan</span>
            <i className={`fas fa-chevron-${activeMenu === 'analisis' ? 'up' : 'down'}`}></i>
          </button>
          
          {activeMenu === 'analisis' && (
            <div className="mega-menu-dropdown animate-fade-in">
              <div className="mega-menu-content">
                {/* Column 1: Analisis */}
                <div className="mega-menu-column">
                  <h4 className="mega-menu-title">
                    <i className="fas fa-chart-line"></i> Analisis
                  </h4>
                  <ul className="mega-menu-list">
                    <li>
                      <Link to="/laporan-penjualan" className="mega-menu-item">
                        <div className="mega-menu-icon bg-blue">
                          <i className="fas fa-chart-bar"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Laporan Penjualan</span>
                          <span className="mega-menu-desc">Analisa penjualan</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/laporan-stok" className="mega-menu-item">
                        <div className="mega-menu-icon bg-green">
                          <i className="fas fa-boxes"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Laporan Stok</span>
                          <span className="mega-menu-desc">Analisa inventori</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/laporan-keuangan" className="mega-menu-item">
                        <div className="mega-menu-icon bg-purple">
                          <i className="fas fa-wallet"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Laporan Keuangan</span>
                          <span className="mega-menu-desc">Analisa keuangan</span>
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Column 2: Pengaturan */}
                <div className="mega-menu-column">
                  <h4 className="mega-menu-title">
                    <i className="fas fa-cogs"></i> Pengaturan
                  </h4>
                  <ul className="mega-menu-list">
                    <li>
                      <Link to="/outlet" className="mega-menu-item">
                        <div className="mega-menu-icon bg-teal">
                          <i className="fas fa-store-alt"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Outlet</span>
                          <span className="mega-menu-desc">Kelola cabang</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/role-akses" className="mega-menu-item">
                        <div className="mega-menu-icon bg-cyan">
                          <i className="fas fa-user-shield"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Role & Akses</span>
                          <span className="mega-menu-desc">Manage permissions</span>
                        </div>
                      </Link>
                    </li>
                    <li>
                      <Link to="/integrasi" className="mega-menu-item">
                        <div className="mega-menu-icon bg-amber">
                          <i className="fas fa-plug"></i>
                        </div>
                        <div className="mega-menu-text">
                          <span className="mega-menu-label">Integrasi</span>
                          <span className="mega-menu-desc">Payment & APIs</span>
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="navbar-search">
        <i className="fas fa-search"></i>
        <input
          type="text"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      {/* Right Side */}
      <div className="navbar-right">
        {/* Notification Icon */}
        <button className="navbar-icon-btn">
          <i className="fas fa-bell"></i>
          <span className="notification-badge">3</span>
        </button>

        {/* User Profile with Mega Menu */}
        <div className="user-menu-wrapper">
          <button 
            className={`navbar-profile ${activeMenu === 'user' ? 'active' : ''}`}
            onClick={() => toggleMenu('user')}
          >
            <div className="profile-avatar">
              {employee?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="profile-info">
              <span className="profile-name">{employee?.name || 'User'}</span>
              <span className="profile-role">{employee?.role || 'Guest'}</span>
            </div>
            <i className={`fas fa-chevron-${activeMenu === 'user' ? 'up' : 'down'} profile-chevron`}></i>
          </button>

          {activeMenu === 'user' && (
            <div className="user-menu-dropdown animate-fade-in">
              <div className="user-menu-header">
                <div className="user-menu-avatar">
                  {employee?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="user-menu-info">
                  <span className="user-menu-name">{employee?.name || 'User'}</span>
                  <span className="user-menu-email">admin@posku.com</span>
                </div>
              </div>
              <div className="user-menu-divider"></div>
              <ul className="user-menu-list">
                <li>
                  <a href="#profile" className="user-menu-item">
                    <i className="fas fa-user"></i>
                    <span>Profil Saya</span>
                  </a>
                </li>
                <li>
                  <a href="#settings" className="user-menu-item">
                    <i className="fas fa-cog"></i>
                    <span>Pengaturan</span>
                  </a>
                </li>
                <li>
                  <a href="#switch-outlet" className="user-menu-item">
                    <i className="fas fa-store"></i>
                    <span>Ganti Outlet</span>
                  </a>
                </li>
                <li>
                  <a href="#roles" className="user-menu-item">
                    <i className="fas fa-user-shield"></i>
                    <span>Role & Akses</span>
                  </a>
                </li>
              </ul>
              <div className="user-menu-divider"></div>
              <ul className="user-menu-list">
                <li>
                  <a href="#logout" className="user-menu-item logout">
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                  </a>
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
