import React from 'react';

/**
 * Footer Component - Modern & Aesthetic Design
 * Matches the polished HTML version with Tailwind CDN
 */

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-10 px-8 font-sans text-slate-600">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        
        {/* Left Side - Brand & Inline Links */}
        <div className="col-span-12 lg:col-span-5">
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            A little bit more about POSKU
          </h3>
          <p className="text-sm text-slate-500 italic mb-6">
            "Empowering your business with smart solutions"
          </p>
          
          {/* Inline Link Groups */}
          <div className="space-y-3">
            <div>
              <span className="text-xs font-semibold text-slate-900 uppercase tracking-wide">An inside look:</span>
              <div className="inline-flex flex-wrap gap-3 ml-2">
                <a href="#about" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">About</a>
                <span className="text-slate-300">·</span>
                <a href="#careers" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Careers</a>
                <span className="text-slate-300">·</span>
                <a href="#press" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Press</a>
                <span className="text-slate-300">·</span>
                <a href="#blog" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Blog</a>
              </div>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-900 uppercase tracking-wide">Follow us:</span>
              <div className="inline-flex flex-wrap gap-3 ml-2">
                <a href="#facebook" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Facebook</a>
                <span className="text-slate-300">·</span>
                <a href="#twitter" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Twitter</a>
                <span className="text-slate-300">·</span>
                <a href="#instagram" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Instagram</a>
                <span className="text-slate-300">·</span>
                <a href="#linkedin" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">LinkedIn</a>
              </div>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-900 uppercase tracking-wide">Fine print:</span>
              <div className="inline-flex flex-wrap gap-3 ml-2">
                <a href="#privacy" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Privacy</a>
                <span className="text-slate-300">·</span>
                <a href="#terms" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Terms</a>
                <span className="text-slate-300">·</span>
                <a href="#cookies" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Cookies</a>
                <span className="text-slate-300">·</span>
                <a href="#contact" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - 3 Column Grid */}
        <div className="col-span-12 lg:col-span-7">
          <div className="grid grid-cols-3 gap-8">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide mb-4">Overview</h4>
              <ul className="space-y-2.5">
                <li><a href="#features" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Features</a></li>
                <li><a href="#pricing" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Pricing</a></li>
                <li><a href="#demo" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Request Demo</a></li>
                <li><a href="#integrations" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Integrations</a></li>
              </ul>
            </div>
            {/* Resources */}
            <div>
              <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide mb-4">Resources</h4>
              <ul className="space-y-2.5">
                <li><a href="#docs" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Documentation</a></li>
                <li><a href="#api" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">API Reference</a></li>
                <li><a href="#guides" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Guides</a></li>
                <li><a href="#support" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Support</a></li>
              </ul>
            </div>
            {/* Solutions */}
            <div>
              <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wide mb-4">Solutions</h4>
              <ul className="space-y-2.5">
                <li><a href="#retail" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Retail</a></li>
                <li><a href="#restaurant" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Restaurant</a></li>
                <li><a href="#ecommerce" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">E-Commerce</a></li>
                <li><a href="#enterprise" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Enterprise</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center border-t border-slate-100 pt-6 mt-8 text-xs text-slate-400">
        {/* Left */}
        <div className="flex items-center gap-2">
          <span>© 2011–2026 POSKU</span>
          <span className="hidden sm:inline">·</span>
          <span>Enjoy the rest of your day!</span>
        </div>
        
        {/* Right - Payment Badges */}
        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <span>We accept:</span>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-500">Visa</span>
            <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-500">Mastercard</span>
            <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-500">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
