import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { 
  Search, Sun, Moon, Globe, User, ChevronDown, Menu, X, Plus, 
  Building, Map, FileText, ArrowRightLeft, Heart, Sparkles, LayoutDashboard 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    darkMode, setDarkMode, currentUser, login, logout, 
    favorites, compareCart, language, setLanguage, addNotification 
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Login Modal Form State
  const [emailInput, setEmailInput] = useState('');
  const [selectedRole, setSelectedRole] = useState<'buyer' | 'seller' | 'agent' | 'admin'>('buyer');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menus on page change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchOpen(false);
    navigate(`/properties?search=${encodeURIComponent(searchQuery)}`);
    addNotification(`Searching for: ${searchQuery}`, "info");
    setSearchQuery('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      addNotification("Please enter an email address", "warning");
      return;
    }
    login(emailInput, selectedRole);
    setIsAuthModalOpen(false);
    setEmailInput('');
  };

  const navigationLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#F8F6F3]/95 dark:bg-[#121212]/95 backdrop-blur-md shadow-md py-4 border-b border-stone-200/40 dark:border-stone-800/40' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <Link 
            to="/" 
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="font-serif text-2xl md:text-3xl font-light tracking-widest text-[#202020] dark:text-[#F8F6F3] transition-colors">
              WEST WAY
            </span>
            <span className="text-xs text-[#A78A7F] font-semibold border-l border-stone-300 dark:border-stone-700 pl-2 self-end mb-1">
              REALTY
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              to="/" 
              className={`text-xs uppercase tracking-widest font-semibold hover:text-[#A78A7F] transition-colors relative py-1 group ${
                location.pathname === '/' ? 'text-[#A78A7F]' : 'text-[#202020] dark:text-[#F8F6F3]'
              }`}
            >
              Home
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#A78A7F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
            </Link>

            <Link 
              to="/about" 
              className={`text-xs uppercase tracking-widest font-semibold hover:text-[#A78A7F] transition-colors relative py-1 group ${
                location.pathname === '/about' ? 'text-[#A78A7F]' : 'text-[#202020] dark:text-[#F8F6F3]'
              }`}
            >
              About
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#A78A7F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
            </Link>

            {/* Mega Menu Toggle */}
            <div 
              className="relative py-1 group"
              onMouseEnter={() => setActiveMegaMenu('discover')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button 
                className="text-xs uppercase tracking-widest font-semibold hover:text-[#A78A7F] transition-colors flex items-center gap-1 text-[#202020] dark:text-[#F8F6F3]"
              >
                Catalog & Services
                <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
              </button>

              {/* Mega Menu Panel */}
              <div 
                className={`absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[680px] bg-white dark:bg-[#1E1E1E] shadow-2xl rounded-3xl border border-stone-200/50 dark:border-stone-800/80 p-8 grid grid-cols-3 gap-6 transition-all duration-300 pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 before:content-[''] before:absolute before:-top-4 before:left-0 before:w-full before:h-4`}
              >
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#A78A7F] uppercase tracking-wider mb-3">Residential</h4>
                  <ul className="space-y-2 text-xs">
                    <li><Link to="/properties?type=villa" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Villas & Estates</Link></li>
                    <li><Link to="/properties?type=apartment" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Luxury Apartments</Link></li>
                    <li><Link to="/rentals" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Rental Residences</Link></li>
                    <li><Link to="/properties?type=farm house" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Meadow Farm Houses</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#A78A7F] uppercase tracking-wider mb-3">Commercial & Land</h4>
                  <ul className="space-y-2 text-xs">
                    <li><Link to="/land" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Acreage & Plot Listings</Link></li>
                    <li><Link to="/commercial" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Corporate Headquarters</Link></li>
                    <li><Link to="/properties?type=office" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Ateliers & Creative Studios</Link></li>
                    <li><Link to="/properties?type=warehouse" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Creative Warehouses</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#A78A7F] uppercase tracking-wider mb-3">Intermediary Hub</h4>
                  <ul className="space-y-2 text-xs">
                    <li><Link to="/sell" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Sell Your Property</Link></li>
                    <li><Link to="/buy" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Buy Property / Quiz</Link></li>
                    <li><Link to="/loans" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Loan Assistance & EMI</Link></li>
                    <li><Link to="/legal" className="text-stone-600 dark:text-stone-300 hover:text-[#202020] dark:hover:text-[#F8F6F3] transition-colors">Legal Contract Verification</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            <Link 
              to="/agents" 
              className={`text-xs uppercase tracking-widest font-semibold hover:text-[#A78A7F] transition-colors relative py-1 group ${
                location.pathname === '/agents' ? 'text-[#A78A7F]' : 'text-[#202020] dark:text-[#F8F6F3]'
              }`}
            >
              Agents
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#A78A7F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
            </Link>

            <Link 
              to="/blog" 
              className={`text-xs uppercase tracking-widest font-semibold hover:text-[#A78A7F] transition-colors relative py-1 group ${
                location.pathname === '/blog' ? 'text-[#A78A7F]' : 'text-[#202020] dark:text-[#F8F6F3]'
              }`}
            >
              Blog
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#A78A7F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
            </Link>
          </nav>

          {/* User Controls Panel */}
          <div className="hidden lg:flex items-center gap-6 text-[#202020] dark:text-[#F8F6F3]">
            {/* Dark Mode toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="hover:text-[#A78A7F] transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Language toggle */}
            <button 
              onClick={() => {
                const nextLang = language === 'EN' ? 'SE' : 'EN';
                setLanguage(nextLang);
                addNotification(`Language changed to ${nextLang === 'EN' ? 'English' : 'Swedish'}`, "info");
              }}
              className="hover:text-[#A78A7F] transition-colors flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
              aria-label="Change Language"
            >
              <Globe className="w-4 h-4" />
              <span>{language}</span>
            </button>

            {/* Search Open */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="hover:text-[#A78A7F] transition-colors"
              aria-label="Search Catalog"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Favorites Icon */}
            <Link 
              to={currentUser ? "/dashboard" : "#"} 
              onClick={(e) => {
                if(!currentUser) {
                  e.preventDefault();
                  setIsAuthModalOpen(true);
                  addNotification("Please sign in to view saved properties", "info");
                }
              }}
              className="relative hover:text-[#A78A7F] transition-colors"
            >
              <Heart className="w-4.5 h-4.5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#A78A7F] text-[#202020] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Auth / Dashboard link */}
            {currentUser ? (
              <div className="flex items-center gap-4">
                <Link
                  to="/dashboard"
                  className="hover:text-[#A78A7F] transition-colors flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 text-xs font-semibold uppercase tracking-wider"
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="hover:text-[#A78A7F] transition-colors flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
              >
                <User className="w-4.5 h-4.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Post Property */}
            <Link
              to="/sell"
              className="bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] dark:bg-[#F8F6F3] dark:text-[#202020] dark:hover:bg-[#D8C3A5] px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center gap-1 text-white"
            >
              <Plus className="w-4 h-4" />
              <span>Post Listing</span>
            </Link>
          </div>

          {/* Mobile Hamburguer Control */}
          <div className="flex lg:hidden items-center gap-4 text-[#202020] dark:text-[#F8F6F3]">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="hover:text-[#A78A7F] transition-colors"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 hover:text-[#A78A7F] transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#F8F6F3] dark:bg-[#121212] pt-28 px-8 overflow-y-auto animate-fade-in-up lg:hidden">
          <nav className="flex flex-col gap-6">
            <Link to="/" className="font-serif text-2xl text-[#202020] dark:text-[#F8F6F3]">Home</Link>
            <Link to="/about" className="font-serif text-2xl text-[#202020] dark:text-[#F8F6F3]">About Us</Link>
            
            <div className="border-t border-stone-200 dark:border-stone-800 pt-4">
              <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold mb-3">Residential Properties</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link to="/properties?type=villa" className="text-stone-600 dark:text-stone-300">Villas & Estates</Link>
                <Link to="/properties?type=apartment" className="text-stone-600 dark:text-stone-300">Luxury Apartments</Link>
                <Link to="/rentals" className="text-stone-600 dark:text-stone-300">Rentals</Link>
                <Link to="/properties?type=farm house" className="text-stone-600 dark:text-stone-300">Farm Houses</Link>
              </div>
            </div>

            <div className="border-t border-stone-200 dark:border-stone-800 pt-4">
              <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold mb-3">Commercial & Land</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link to="/land" className="text-stone-600 dark:text-stone-300">plots & land</Link>
                <Link to="/commercial" className="text-stone-600 dark:text-stone-300">Commercial spaces</Link>
              </div>
            </div>

            <div className="border-t border-stone-200 dark:border-stone-800 pt-4">
              <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold mb-3">Hub & Services</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Link to="/sell" className="text-stone-600 dark:text-stone-300">List Property</Link>
                <Link to="/buy" className="text-stone-600 dark:text-stone-300">Property Finder Quiz</Link>
                <Link to="/loans" className="text-stone-600 dark:text-stone-300">Loan & EMI calculators</Link>
                <Link to="/legal" className="text-stone-600 dark:text-stone-300">Legal Verification</Link>
                <Link to="/agents" className="text-stone-600 dark:text-stone-300">Meet our Agents</Link>
                <Link to="/blog" className="text-stone-600 dark:text-stone-300">Latest Blogs</Link>
              </div>
            </div>

            <div className="border-t border-stone-200 dark:border-stone-800 pt-6 flex flex-col gap-4">
              {currentUser ? (
                <div className="space-y-4">
                  <div className="text-stone-800 dark:text-stone-200">
                    Signed in as: <strong className="capitalize">{currentUser.name} ({currentUser.role})</strong>
                  </div>
                  <div className="flex gap-4">
                    <Link to="/dashboard" className="bg-[#202020] text-white px-4 py-2 rounded-xl text-xs uppercase tracking-widest">Dashboard</Link>
                    <button onClick={logout} className="text-stone-500 text-xs uppercase tracking-widest">Logout</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="bg-[#202020] text-white py-3 rounded-xl text-xs font-semibold uppercase tracking-widest text-center"
                >
                  Sign In
                </button>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Global Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in-up">
          <button 
            onClick={() => setIsSearchOpen(false)}
            className="absolute top-8 right-8 text-stone-300 hover:text-white p-2"
          >
            <X className="w-8 h-8" />
          </button>
          
          <form onSubmit={handleSearchSubmit} className="max-w-2xl w-full">
            <h2 className="font-serif text-3xl text-white font-light tracking-wide mb-6 text-center">
              Search West Way Collections
            </h2>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type location, property type, or features..."
                className="w-full bg-transparent border-b-2 border-[#D8C3A5] py-4 px-2 text-2xl text-white placeholder-stone-500 font-light focus:outline-none focus:border-white transition-colors"
                autoFocus
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#D8C3A5] hover:text-white transition-colors"
              >
                <Search className="w-8 h-8" />
              </button>
            </div>
            <p className="text-xs text-stone-400 mt-4 text-center">
              Examples: "Bel Air Villa", "Commercial warehouse", "Land Malibu", "Apartment Stockholm"
            </p>
          </form>
        </div>
      )}

      {/* Role-based Authentication Overlay Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl w-full max-w-md p-8 shadow-2xl border border-stone-200 dark:border-stone-800/80 relative animate-fade-in-up">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3] mb-2">
              Sign In to West Way
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              Access curated search, dashboard, property listings, and agent communications.
            </p>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
                  Assigned User Role (Interactive Demonstration)
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as any)}
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
                >
                  <option value="buyer">Discerning Buyer (View profile & appointments)</option>
                  <option value="seller">Property Owner (Upload & list properties)</option>
                  <option value="agent">West Way Agent (Manage listings, reviews, messages)</option>
                  <option value="admin">System Administrator (Track listings, analytics, reviews)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] dark:bg-[#F8F6F3] dark:text-[#202020] dark:hover:bg-[#D8C3A5] text-white py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 mt-2"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 border-t border-stone-100 dark:border-stone-800 pt-4 text-center">
              <span className="text-[11px] text-stone-500">
                Are you looking to list a property? Sign in as <strong>Seller</strong> to use the post creator.
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default Navbar;
