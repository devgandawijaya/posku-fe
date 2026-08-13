import React from 'react';
import './Sidebar.css';

/**
 * Sidebar Component
 * - Main navigation menu with hover effects & active indicator
 */
interface SidebarProps {
  isOpen: boolean;
  activeItem: string;
  onNavigate: (path: string) => void;
}

// Menu items configuration
const menuItems = [
  { id: 'dashboard', icon: 'fa-home', label: 'Dashboard', path: '/dashboard' },
  { id: 'products', icon: 'fa-box', label: 'Products', path: '/products' },
  { id: 'transactions', icon: 'fa-shopping-cart', label: 'Transactions', path: '/transactions' },
  { id: 'employees', icon: 'fa-users', label: 'Employees', path: '/employees' },
  { id: 'reports', icon: 'fa-chart-bar', label: 'Reports', path: '/reports' },
  { id: 'settings', icon: 'fa-cog', label: 'Settings', path: '/settings' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeItem, onNavigate }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Logo Section */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <i className="fas fa-store"></i>
          <span>POSKU</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`sidebar-menu-item ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.path)}
              >
                <i className={`fas ${item.icon}`}></i>
                <span className="menu-label">{item.label}</span>
                {activeItem === item.id && <span className="active-indicator"></span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
