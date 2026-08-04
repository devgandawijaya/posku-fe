import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

/**
 * Footer Component - Compact & Clean
 */
export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left - Brand & Copyright */}
        <div className="footer-brand">
          <Link to="/dashboard" className="footer-logo">
            <i className="fas fa-store"></i>
            <span>POSKU</span>
          </Link>
          <span className="footer-copyright">
            © {currentYear} POSKU. All rights reserved.
          </span>
        </div>

        {/* Right - Links */}
        <div className="footer-links">
          <Link to="#" className="footer-link">Tentang</Link>
          <span className="footer-divider">·</span>
          <Link to="#" className="footer-link">Bantuan</Link>
          <span className="footer-divider">·</span>
          <Link to="#" className="footer-link">Kebijakan</Link>
          <span className="footer-divider">·</span>
          <Link to="#" className="footer-link">Kontak</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
