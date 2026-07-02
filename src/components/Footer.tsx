import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { addNotification } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addNotification("Thank you for subscribing to West Way Intel.", "success");
    setEmail('');
  };

  return (
    <footer className="bg-[#202020] text-[#F8F6F3] border-t border-stone-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
        
        {/* Brand & Tagline */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="font-serif text-3xl font-light tracking-widest text-[#F8F6F3]">
              WEST WAY
            </span>
            <span className="text-xs text-[#D8C3A5] font-semibold border-l border-stone-600 pl-2 self-end mb-1">
              REALTY
            </span>
          </Link>
          <p className="text-stone-400 text-sm max-w-sm leading-relaxed font-light">
            Connecting Property Owners with the Right Buyers. We provide a trusted intermediary platform bridging premium land, commercial, and residential estates.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="text-stone-400 hover:text-[#D8C3A5] transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="text-stone-400 hover:text-[#D8C3A5] transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="text-stone-400 hover:text-[#D8C3A5] transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="text-stone-400 hover:text-[#D8C3A5] transition-colors" aria-label="Facebook">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Links Column 1: Properties */}
        <div>
          <h4 className="font-serif text-sm font-semibold tracking-wider text-[#D8C3A5] uppercase mb-5">Properties</h4>
          <ul className="space-y-3 text-sm text-stone-400 font-light">
            <li><Link to="/properties?type=villa" className="hover:text-white transition-colors">Villas & Estates</Link></li>
            <li><Link to="/properties?type=apartment" className="hover:text-white transition-colors">Luxury Condominiums</Link></li>
            <li><Link to="/land" className="hover:text-white transition-colors">Land & Plots</Link></li>
            <li><Link to="/commercial" className="hover:text-white transition-colors">Commercial Space</Link></li>
            <li><Link to="/rentals" className="hover:text-white transition-colors">Rental Residences</Link></li>
          </ul>
        </div>

        {/* Links Column 2: Services */}
        <div>
          <h4 className="font-serif text-sm font-semibold tracking-wider text-[#D8C3A5] uppercase mb-5">Services</h4>
          <ul className="space-y-3 text-sm text-stone-400 font-light">
            <li><Link to="/sell" className="hover:text-white transition-colors">List Your Property</Link></li>
            <li><Link to="/buy" className="hover:text-white transition-colors">Find Your Property</Link></li>
            <li><Link to="/loans" className="hover:text-white transition-colors">Loan Assistance</Link></li>
            <li><Link to="/legal" className="hover:text-white transition-colors">Legal Advisory</Link></li>
            <li><Link to="/agents" className="hover:text-white transition-colors">Partner Directory</Link></li>
          </ul>
        </div>

        {/* Links Column 3: Company */}
        <div>
          <h4 className="font-serif text-sm font-semibold tracking-wider text-[#D8C3A5] uppercase mb-5">Company</h4>
          <ul className="space-y-3 text-sm text-stone-400 font-light">
            <li><Link to="/about" className="hover:text-white transition-colors">About Studio</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Editorial Journal</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Office</Link></li>
          </ul>
        </div>

      </div>

      {/* Newsletter Block */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-12 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-lg font-serif tracking-wide text-white">Subscribe to West Way Intel</h4>
          <p className="text-xs text-stone-400 font-light mt-1">Receive off-market land deals, architectural briefings, and luxury market reports.</p>
        </div>
        <form onSubmit={handleSubscribe} className="relative w-full max-w-sm">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full bg-stone-900 border border-stone-800 rounded-xl py-3 px-4 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-[#D8C3A5] transition-colors pr-12"
            required
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#D8C3A5] text-[#202020] p-1.5 rounded-lg hover:bg-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-6 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 font-light gap-4">
        <div>
          &copy; {new Date().getFullYear()} West Way Realty. All rights reserved.
        </div>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-stone-300 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
