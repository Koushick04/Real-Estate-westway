import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db, Property } from '../data/mockDb';
import { 
  Search, ShieldCheck, UserCheck, Scale, KeyRound, Compass, FileSpreadsheet, 
  MapPin, Bed, Bath, Move, ArrowRight, Heart, ArrowRightLeft, MessageSquare, Play 
} from 'lucide-react';

export const Home: React.FC = () => {
  const { toggleFavorite, favorites, toggleCompare, compareCart } = useApp();
  const navigate = useNavigate();

  // Search form state
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBudget, setSearchBudget] = useState('');
  const [searchArea, setSearchArea] = useState('');

  // Counters state (interactive simulation)
  const [stats, setStats] = useState({ years: 0, sold: 0, clients: 0, cities: 0 });

  // Testimonial slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const properties = db.getProperties().filter(p => p.featured && p.status === 'available');
  const testimonials = db.getTestimonials();

  // Animate numbers on mount
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(Math.floor((15 / steps) * step), 15),
        sold: Math.min(Math.floor((480 / steps) * step), 480),
        clients: Math.min(Math.floor((920 / steps) * step), 920),
        cities: Math.min(Math.floor((28 / steps) * step), 28)
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let query = '';
    if (searchLocation) query += `&search=${encodeURIComponent(searchLocation)}`;
    if (searchType) query += `&type=${searchType}`;
    if (searchBudget) query += `&budget=${searchBudget}`;
    if (searchArea) query += `&area=${searchArea}`;
    
    navigate(`/properties?${query}`);
  };

  return (
    <div className="pt-0">
      
      {/* 1. Cinematic Full-Screen Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Cinematic Zoom Video/Image Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Architecture Background"
            className="w-full h-full object-cover scale-100 animate-slow-zoom brightness-[0.7] dark:brightness-[0.4]"
          />
          {/* Subtle Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/80 via-transparent to-[#202020]/40"></div>
        </div>

        {/* Floating Particles (Luxury stars mock) */}
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-wrap items-center justify-around opacity-30">
          <div className="w-1.5 h-1.5 bg-[#D8C3A5] rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
          <div className="w-2.5 h-2.5 bg-[#D8C3A5] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-1 h-1 bg-[#D8C3A5] rounded-full animate-float"></div>
        </div>

        {/* Hero Copywriting */}
        <div className="relative z-20 text-center max-w-4xl px-6 space-y-6">
          <h1 className="font-serif text-5xl md:text-8xl text-white font-light tracking-wide leading-tight">
            Find More Than Property.<br />
            <span className="italic text-[#D8C3A5] font-normal">Find Your Future.</span>
          </h1>
          <p className="text-[#F8F6F3]/80 text-sm md:text-lg tracking-widest max-w-2xl mx-auto leading-relaxed font-light">
            Connecting trusted buyers, investors, and builders through Scandinavian-inspired minimalist design and architectural integrity.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/properties"
              className="bg-[#D8C3A5] hover:bg-white text-[#202020] px-8 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300"
            >
              Browse Properties
            </Link>
            <Link
              to="/sell"
              className="bg-transparent hover:bg-white/10 text-white border border-white/40 px-8 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300"
            >
              Sell Your Property
            </Link>
          </div>
        </div>

        {/* Floating Interactive Property Search */}
        <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 z-20 max-w-5xl lg:mx-auto">
          <form 
            onSubmit={handleSearchSubmit}
            className="bg-white/80 dark:bg-[#1E1E1E]/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-stone-200/20 grid grid-cols-1 md:grid-cols-5 gap-4"
          >
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Location</label>
              <input
                type="text"
                placeholder="e.g. Bel Air, Malibu"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800 px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Property Type</label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800 px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
              >
                <option value="">All Types</option>
                <option value="villa">Villas</option>
                <option value="apartment">Apartments</option>
                <option value="land">Land plots</option>
                <option value="commercial">Commercial</option>
                <option value="farm house">Farm Houses</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Max Budget</label>
              <select
                value={searchBudget}
                onChange={(e) => setSearchBudget(e.target.value)}
                className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800 px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
              >
                <option value="">No Limit</option>
                <option value="2000000">$2,000,000</option>
                <option value="4000000">$4,000,000</option>
                <option value="6000000">$6,000,000</option>
                <option value="10000000">$10,000,000</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Min Area (sq ft)</label>
              <input
                type="number"
                placeholder="Min sq ft"
                value={searchArea}
                onChange={(e) => setSearchArea(e.target.value)}
                className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800 px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white py-3 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Interactive Statistics Dashboard Counters */}
      <section className="bg-white dark:bg-[#1C1C1C] py-16 border-b border-stone-200/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <h3 className="font-serif text-4xl md:text-5xl text-[#A78A7F] font-light">{stats.years}+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#202020] dark:text-[#F8F6F3]">Years Experience</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-4xl md:text-5xl text-[#A78A7F] font-light">${stats.sold}M+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#202020] dark:text-[#F8F6F3]">Properties Transactions</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-4xl md:text-5xl text-[#A78A7F] font-light">{stats.clients}+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#202020] dark:text-[#F8F6F3]">Trusted Partners</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-4xl md:text-5xl text-[#A78A7F] font-light">{stats.cities}+</h3>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#202020] dark:text-[#F8F6F3]">Metropolitan Hubs</p>
          </div>
        </div>
      </section>

      {/* 3. Editorial About Section (Overlapping Layout) */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Overlapping Images Column */}
          <div className="lg:col-span-6 relative h-[450px]">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Scandinavian minimalist home exterior"
              className="absolute left-0 top-0 w-4/5 h-[340px] object-cover rounded-3xl shadow-lg border-4 border-[#F8F6F3]"
            />
            <img
              src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80"
              alt="Luxury bathroom oak detailing"
              className="absolute right-0 bottom-0 w-3/5 h-[260px] object-cover rounded-3xl shadow-2xl border-4 border-[#F8F6F3] animate-float"
            />
          </div>

          {/* Copywriting Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">The Intermediary Advantage</h3>
            <h2 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light leading-snug">
              Simplifying relationships between land sellers, developers, and discerning buyers.
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              We do not directly sell real estate. West Way Realty acts as an independent luxury gateway. We verify legal deeds, compile geological and planning records, construct interactive valuations, and introduce pre-vetted buyers to developers, building designers, and estate owners.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex gap-2">
                <ShieldCheck className="w-5 h-5 text-[#A78A7F] shrink-0" />
                <span className="text-xs font-semibold text-[#202020] dark:text-[#F8F6F3]">100% Deed Verification</span>
              </div>
              <div className="flex gap-2">
                <UserCheck className="w-5 h-5 text-[#A78A7F] shrink-0" />
                <span className="text-xs font-semibold text-[#202020] dark:text-[#F8F6F3]">Pre-vetted Buyers Pool</span>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#202020] dark:text-[#F8F6F3] border-b-2 border-[#D8C3A5] pb-1 hover:border-[#202020] transition-colors"
            >
              <span>Read Our Mission Statement</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Properties Section */}
      <section className="py-20 bg-stone-100 dark:bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold mb-2">Curated Architectural Works</h3>
              <h2 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Featured Estates</h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#202020] dark:text-[#F8F6F3] hover:text-[#A78A7F] transition-colors"
            >
              <span>Explore All Listings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p) => (
              <div 
                key={p.id}
                className="bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover group flex flex-col h-full"
              >
                {/* Thumbnail Slider Mock */}
                <div className="relative h-64 overflow-hidden shrink-0">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Category Chip */}
                  <span className="absolute top-4 left-4 bg-white/95 dark:bg-[#202020]/95 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#A78A7F]">
                    {p.type} • {p.category}
                  </span>
                  
                  {/* Card Quick Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <button
                      onClick={() => toggleFavorite(p.id)}
                      className="bg-white/90 dark:bg-[#202020]/90 p-2.5 rounded-full hover:bg-white transition-all shadow-md text-stone-600 dark:text-stone-300"
                    >
                      <Heart 
                        className={`w-4 h-4 transition-colors ${favorites.includes(p.id) ? 'fill-red-500 text-red-500' : ''}`} 
                      />
                    </button>
                    <button
                      onClick={() => toggleCompare(p)}
                      className="bg-white/90 dark:bg-[#202020]/90 p-2.5 rounded-full hover:bg-white transition-all shadow-md text-stone-600 dark:text-stone-300"
                    >
                      <ArrowRightLeft 
                        className={`w-4 h-4 transition-colors ${compareCart.some(item => item.id === p.id) ? 'text-[#D8C3A5]' : ''}`} 
                      />
                    </button>
                  </div>

                  {/* Projected ROI Overlay */}
                  {p.roi && (
                    <div className="absolute bottom-4 left-4 bg-[#202020]/90 text-white px-3 py-1 rounded-lg text-[10px] font-semibold tracking-wider">
                      Projected ROI: {p.roi}%
                    </div>
                  )}
                </div>

                {/* Card Info Body */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[11px] text-stone-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{p.location}</span>
                    </div>
                    <Link 
                      to={`/properties/${p.id}`}
                      className="block font-serif text-xl text-[#202020] dark:text-[#F8F6F3] hover:text-[#A78A7F] transition-colors line-clamp-1"
                    >
                      {p.title}
                    </Link>
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-light line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  {/* Specifications */}
                  <div className="flex justify-between items-center text-stone-500 dark:text-stone-400 py-3 border-t border-b border-stone-100 dark:border-stone-800 text-xs">
                    {p.bedrooms !== undefined && (
                      <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-stone-400" /> {p.bedrooms} Beds</span>
                    )}
                    {p.bathrooms !== undefined && (
                      <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-stone-400" /> {p.bathrooms} Baths</span>
                    )}
                    <span className="flex items-center gap-1.5"><Move className="w-4 h-4 text-stone-400" /> {p.area.toLocaleString()} sq ft</span>
                  </div>

                  {/* Pricing footer */}
                  <div className="flex justify-between items-center pt-2">
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-stone-400">Intermediate Price</p>
                      <p className="text-lg font-semibold text-[#A78A7F]">
                        ${(p.price / 1000000).toFixed(2)}M
                      </p>
                    </div>
                    <Link
                      to={`/properties/${p.id}`}
                      className="bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white p-2.5 rounded-xl transition-all duration-300"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Custom Services Interactive Showcase */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Comprehensive Capabilities</h3>
          <h2 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">West Way Offerings</h2>
          <p className="text-xs text-stone-400 font-light">Guiding you dynamically across our network of verified builders and legal advisors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover space-y-4">
            <div className="bg-[#F8F6F3] dark:bg-stone-900 text-[#A78A7F] w-12 h-12 rounded-xl flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-[#202020] dark:text-[#F8F6F3]">Land Vetting</h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              Assisting developers and individuals in sourcing raw plots. We provide soil and zoning metadata before introducing buyer to seller.
            </p>
            <Link to="/land" className="text-xs font-bold uppercase tracking-wider text-[#A78A7F] hover:underline flex items-center gap-1 pt-2">
              <span>Find Land</span> <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover space-y-4">
            <div className="bg-[#F8F6F3] dark:bg-stone-900 text-[#A78A7F] w-12 h-12 rounded-xl flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-[#202020] dark:text-[#F8F6F3]">Investment Yields</h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              Evaluating warehouse assets and creative studio lease rates. Our built-in tools simulate project ROI and rental returns.
            </p>
            <Link to="/properties?category=Commercial" className="text-xs font-bold uppercase tracking-wider text-[#A78A7F] hover:underline flex items-center gap-1 pt-2">
              <span>View Commercial</span> <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover space-y-4">
            <div className="bg-[#F8F6F3] dark:bg-stone-900 text-[#A78A7F] w-12 h-12 rounded-xl flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-[#202020] dark:text-[#F8F6F3]">Loan Support</h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              Comparing structural mortgage lending percentages. We match you with vetted bank agents for custom financing schemes.
            </p>
            <Link to="/loans" className="text-xs font-bold uppercase tracking-wider text-[#A78A7F] hover:underline flex items-center gap-1 pt-2">
              <span>Mortgage Estimator</span> <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover space-y-4">
            <div className="bg-[#F8F6F3] dark:bg-stone-900 text-[#A78A7F] w-12 h-12 rounded-xl flex items-center justify-center">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg text-[#202020] dark:text-[#F8F6F3]">Deed & Contract</h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              Drafting intermediary security disclosures. We coordinate escrow setup via trusted third-party Scandinavian legal houses.
            </p>
            <Link to="/legal" className="text-xs font-bold uppercase tracking-wider text-[#A78A7F] hover:underline flex items-center gap-1 pt-2">
              <span>Legal Assistance</span> <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonial Animated Slider Section */}
      <section className="bg-white dark:bg-stone-900 py-24 border-t border-b border-stone-200/30">
        <div className="max-w-4xl mx-auto px-6 px-12 text-center space-y-8">
          <div className="flex justify-center">
            <span className="bg-[#F8F6F3] dark:bg-[#1E1E1E] border border-stone-200/50 text-[#A78A7F] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider">
              Client Success Stories
            </span>
          </div>

          <blockquote className="font-serif text-2xl md:text-4xl text-[#202020] dark:text-[#F8F6F3] font-light leading-relaxed italic">
            "{testimonials[currentTestimonial].quote}"
          </blockquote>

          <div className="flex items-center justify-center gap-4 pt-4">
            <img
              src={testimonials[currentTestimonial].image}
              alt={testimonials[currentTestimonial].name}
              className="w-14 h-14 rounded-full object-cover border border-[#D8C3A5]"
            />
            <div className="text-left">
              <h4 className="font-serif text-base font-semibold text-[#202020] dark:text-[#F8F6F3]">
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-xs text-stone-500">
                {testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}
              </p>
            </div>
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-2.5 pt-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  currentTestimonial === index ? 'bg-[#A78A7F]' : 'bg-stone-300 dark:bg-stone-700'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Developer Partners Infinite Slider (Marquee Animation) */}
      <section className="py-16 overflow-hidden bg-[#F8F6F3] dark:bg-[#121212] border-b border-stone-200/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 text-center md:text-left">
          <h4 className="text-xs uppercase tracking-widest text-stone-400 font-bold">Accredited Development Partners</h4>
        </div>
        <div className="relative w-full flex overflow-x-hidden">
          <div className="animate-marquee flex gap-16 items-center whitespace-nowrap text-stone-400 dark:text-stone-600 font-serif text-3xl font-light py-2">
            <span>STUDIO GRÖN BUILDERS</span>
            <span>VANE ARCHITECTURE</span>
            <span>STERLING & CO DEVELOPERS</span>
            <span>NORDIC SPACES AB</span>
            <span>SÖDERMALM CONSTRUCTIONS</span>
            <span>ASPEN LOG HOMES</span>
            {/* Duplicate for infinite effect */}
            <span>STUDIO GRÖN BUILDERS</span>
            <span>VANE ARCHITECTURE</span>
            <span>STERLING & CO DEVELOPERS</span>
            <span>NORDIC SPACES AB</span>
            <span>SÖDERMALM CONSTRUCTIONS</span>
            <span>ASPEN LOG HOMES</span>
          </div>
        </div>
      </section>

      {/* 8. Call to Action Newsletter */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-gradient-to-tr from-[#202020] via-stone-850 to-[#202020] text-white p-12 md:p-20 rounded-[40px] text-center space-y-8 relative overflow-hidden shadow-2xl border border-stone-800">
          {/* Accent decoration blur circles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D8C3A5]/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#A78A7F]/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="font-serif text-3xl md:text-5xl font-light leading-snug">
              Ready to Connect with the Right Property Audience?
            </h2>
            <p className="text-sm text-stone-400 font-light leading-relaxed max-w-lg mx-auto">
              Sellers list for free, and institutional developers get tailored off-market catalog features. Vetted legal escrow.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                to="/sell"
                className="bg-[#D8C3A5] hover:bg-white text-[#202020] px-8 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                Post Your Listing
              </Link>
              <Link
                to="/buy"
                className="bg-transparent hover:bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300"
              >
                Launch Property Finder Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default Home;
