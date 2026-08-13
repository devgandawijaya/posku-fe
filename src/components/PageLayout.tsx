import React from 'react';
import './DashboardLayout.css';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

/**
 * PageLayout - Wrapper component with Navbar and Footer
 * Styled to match DashboardLayout
 */
export const PageLayout: React.FC<PageLayoutProps> = ({ children, title, subtitle, actions }) => {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Page Header */}
          {title && (
            <header className="page-header">
              <div className="page-header-content">
                <h1 className="page-title">{title}</h1>
                {subtitle && <p className="page-subtitle">{subtitle}</p>}
              </div>
              {actions && <div className="page-header-actions">{actions}</div>}
            </header>
          )}
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PageLayout;
