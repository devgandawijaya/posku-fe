import React from 'react';
import './Footer.css';

/**
 * Footer Component - Match Navbar Theme
 * Using CSS classes from Footer.css
 */

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          {/* Left Side - Brand & Links */}
          <div className="footer-brand">
            <h3 className="footer-title">
              A little bit more about POSKU
            </h3>
            <p className="footer-tagline">
              "Empowering your business with smart solutions"
            </p>
            
            {/* Inline Link Groups */}
            <div className="footer-links-group">
              <div className="footer-link-row">
                <span className="footer-link-label">An inside look:</span>
                <a href="#about" className="footer-link-item">About</a>
                <span className="footer-link-separator">·</span>
                <a href="#careers" className="footer-link-item">Careers</a>
                <span className="footer-link-separator">·</span>
                <a href="#press" className="footer-link-item">Press</a>
                <span className="footer-link-separator">·</span>
                <a href="#blog" className="footer-link-item">Blog</a>
              </div>
              <div className="footer-link-row">
                <span className="footer-link-label">Follow us:</span>
                <a href="#facebook" className="footer-link-item">Facebook</a>
                <span className="footer-link-separator">·</span>
                <a href="#twitter" className="footer-link-item">Twitter</a>
                <span className="footer-link-separator">·</span>
                <a href="#instagram" className="footer-link-item">Instagram</a>
                <span className="footer-link-separator">·</span>
                <a href="#linkedin" className="footer-link-item">LinkedIn</a>
              </div>
              <div className="footer-link-row">
                <span className="footer-link-label">Fine print:</span>
                <a href="#privacy" className="footer-link-item">Privacy</a>
                <span className="footer-link-separator">·</span>
                <a href="#terms" className="footer-link-item">Terms</a>
                <span className="footer-link-separator">·</span>
                <a href="#cookies" className="footer-link-item">Cookies</a>
                <span className="footer-link-separator">·</span>
                <a href="#contact" className="footer-link-item">Contact</a>
              </div>
            </div>
          </div>

          {/* Right Side - 3 Columns */}
          <div className="footer-right">
            <div className="footer-column">
              <h4 className="footer-column-title">Overview</h4>
              <ul className="footer-column-list">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#demo">Request Demo</a></li>
                <li><a href="#integrations">Integrations</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Resources</h4>
              <ul className="footer-column-list">
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#api">API Reference</a></li>
                <li><a href="#guides">Guides</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-column-title">Solutions</h4>
              <ul className="footer-column-list">
                <li><a href="#retail">Retail</a></li>
                <li><a href="#restaurant">Restaurant</a></li>
                <li><a href="#ecommerce">E-Commerce</a></li>
                <li><a href="#enterprise">Enterprise</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <span>© 2011–2026 POSKU</span>
            <span className="footer-greeting">Enjoy the rest of your day!</span>
          </div>
          <div className="footer-payments">
            <span className="payment-label">We accept:</span>
            <div className="payment-logos">
              <span className="payment-logo">Visa</span>
              <span className="payment-logo">Mastercard</span>
              <span className="payment-logo">PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
