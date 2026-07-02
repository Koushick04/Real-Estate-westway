import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db, Property } from '../data/mockDb';
import { 
  MapPin, Bed, Bath, Move, Search, SlidersHorizontal, Grid, List, 
  Map, Save, ArrowRightLeft, Heart, X, Sparkles, AlertCircle 
} from 'lucide-react';

export const Properties: React.FC = () => {
  const { toggleFavorite, favorites, toggleCompare, compareCart, addNotification } = useApp();
  const location = useLocation();

  // URL Query Parameters parsing
  const queryParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const initialSearch = queryParams.get('search') || '';
  const initialType = queryParams.get('type') || '';
  const initialCategory = queryParams.get('category') || '';

  // Filter States
  const [search, setSearch] = useState(initialSearch);
  const [type, setType] = useState(initialType);
  const [category, setCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(15000000);
  const [beds, setBeds] = useState<number | ''>('');
  const [baths, setBaths] = useState<number | ''>('');
  const [minArea, setMinArea] = useState<number | ''>('');
  const [buildStatus, setBuildStatus] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('price-desc');

  // View Layout States
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Sync state if query parameters change
  useEffect(() => {
    setSearch(queryParams.get('search') || '');
    setType(queryParams.get('type') || '');
    setCategory(queryParams.get('category') || '');
    setCurrentPage(1);
  }, [queryParams]);

  const amenitiesList = [
    "Infinity Pool", "Wine Cellar", "Smart Home Integration", 
    "Concierge Service", "Circadian Lighting System", "Wood-fired Sauna",
    "Private Elevator Access", "Ocean View", "Solar Roof Integration"
  ];

  const handleAmenityToggle = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
    setCurrentPage(1);
  };

  const handleSaveSearch = () => {
    addNotification("Search saved. We will notify you when matching listings are posted.", "success");
  };

  const handleResetFilters = () => {
    setSearch('');
    setType('');
    setCategory('');
    setMaxPrice(15000000);
    setBeds('');
    setBaths('');
    setMinArea('');
    setBuildStatus('');
    setSelectedAmenities([]);
    setCurrentPage(1);
  };

  // Filter Logic
  const filteredProperties = useMemo(() => {
    const all = db.getProperties();
    return all.filter(p => {
      // Status - show only available properties on main pages
      if (p.status !== 'available') return false;

      // Location / Search text
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && 
          !p.location.toLowerCase().includes(search.toLowerCase()) &&
          !p.description.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }

      // Property type
      if (type && p.type !== type) return false;

      // Category (Buy / Rent)
      if (category && p.category !== category) return false;

      // Pricing
      if (p.price > maxPrice) return false;

      // Beds
      if (beds !== '' && p.bedrooms !== undefined && p.bedrooms < beds) return false;

      // Baths
      if (baths !== '' && p.bathrooms !== undefined && p.bathrooms < baths) return false;

      // Area
      if (minArea !== '' && p.area < minArea) return false;

      // Construction status
      if (buildStatus && p.constructionStatus !== buildStatus) return false;

      // Selected Amenities
      if (selectedAmenities.length > 0) {
        const hasAll = selectedAmenities.every(a => p.amenities.includes(a));
        if (!hasAll) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.area - a.area;
      return 0;
    });
  }, [search, type, category, maxPrice, beds, baths, minArea, buildStatus, selectedAmenities, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProperties.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProperties, currentPage]);

  return (
    <div className="pt-24 min-h-screen flex flex-col">
      {/* 1. Header Filter Actions */}
      <section className="bg-white dark:bg-[#1C1C1C] border-b border-stone-200/30 px-6 py-6 z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Headline context */}
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-light text-[#202020] dark:text-[#F8F6F3]">
              {category === 'Rent' ? 'Premium Rentals' : type === 'land' ? 'Exclusive Plots & Land' : type === 'commercial' ? 'Commercial Holdings' : 'West Way Collections'}
            </h1>
            <p className="text-xs text-stone-400 font-light mt-0.5">{filteredProperties.length} verified listings available</p>
          </div>

          {/* Quick Filter actions */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input bar */}
            <div className="relative flex-1 md:flex-initial">
              <input
                type="text"
                placeholder="Search location, name..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="w-full md:w-60 bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 dark:border-stone-850 py-2.5 pl-9 pr-4 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5] text-[#202020] dark:text-[#F8F6F3]"
              />
              <Search className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
            </div>

            {/* Toggle advance filters panel */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                showFilters 
                  ? 'bg-[#202020] text-white border-transparent' 
                  : 'bg-white dark:bg-[#1E1E1E] text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            {/* Save Search Alert */}
            <button
              onClick={handleSaveSearch}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-[#F8F6F3] dark:hover:bg-stone-800 text-xs font-semibold uppercase tracking-wider text-[#A78A7F] transition-all duration-300"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save Alert</span>
            </button>

            {/* Layout Toggles */}
            <div className="flex items-center border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 ${viewMode === 'grid' ? 'bg-stone-200 dark:bg-stone-800' : 'bg-white dark:bg-[#1E1E1E]'}`}
                aria-label="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 ${viewMode === 'list' ? 'bg-stone-200 dark:bg-stone-800' : 'bg-white dark:bg-[#1E1E1E]'}`}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Map Toggle */}
            <button
              onClick={() => setShowMap(!showMap)}
              className={`p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 transition-colors ${showMap ? 'bg-[#D8C3A5] text-[#202020]' : 'bg-white dark:bg-[#1E1E1E]'}`}
              aria-label="Toggle Map View"
            >
              <Map className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2. Expanded Filter Drawer Panel */}
        {showFilters && (
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 border-t border-stone-200/20 mt-6 animate-fade-in-up">
            
            {/* Price Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-stone-500 uppercase tracking-wider">
                <span>Max Budget</span>
                <span className="text-[#A78A7F]">${(maxPrice / 1000000).toFixed(2)}M</span>
              </div>
              <input
                type="range"
                min="50000"
                max="15000000"
                step="50000"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
                className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#A78A7F]"
              />
            </div>

            {/* Dynamic Attributes */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Min Beds</label>
                <select
                  value={beds}
                  onChange={(e) => { setBeds(e.target.value === '' ? '' : Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 px-2 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Min Baths</label>
                <select
                  value={baths}
                  onChange={(e) => { setBaths(e.target.value === '' ? '' : Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 px-2 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>
            </div>

            {/* Area & Status */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Min Area (sq ft)</label>
                <input
                  type="number"
                  placeholder="Min sq ft"
                  value={minArea}
                  onChange={(e) => { setMinArea(e.target.value === '' ? '' : Number(e.target.value)); setCurrentPage(1); }}
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 px-2.5 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Build Status</label>
                <select
                  value={buildStatus}
                  onChange={(e) => { setBuildStatus(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 px-2 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                >
                  <option value="">Any</option>
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="Newly Launched">Newly Launched</option>
                </select>
              </div>
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Sort Catalog</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[#F8F6F3] dark:bg-stone-900 border border-stone-200/50 px-2.5 py-2 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
              >
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="area-desc">Area: Largest First</option>
              </select>
            </div>

            {/* Amenities Checklists */}
            <div className="md:col-span-4 border-t border-stone-100 dark:border-stone-850 pt-4">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-2">Filter by Amenities</label>
              <div className="flex flex-wrap gap-2.5">
                {amenitiesList.map((a, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAmenityToggle(a)}
                    className={`text-xs px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                      selectedAmenities.includes(a)
                        ? 'bg-[#A78A7F] text-white border-transparent'
                        : 'bg-[#F8F6F3] dark:bg-stone-900 border-stone-200 text-stone-600 dark:text-stone-300 hover:border-[#D8C3A5]'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            {/* Filters controls footer */}
            <div className="md:col-span-4 flex justify-between items-center border-t border-stone-100 pt-4 text-xs">
              <button 
                onClick={handleResetFilters}
                className="text-stone-400 hover:text-stone-700 font-semibold"
              >
                Clear all filters
              </button>
              <button 
                onClick={() => setShowFilters(false)}
                className="bg-[#202020] text-white px-4 py-1.5 rounded-lg"
              >
                Apply
              </button>
            </div>

          </div>
        )}
      </section>

      {/* 3. Main Catalog Layout Area */}
      <div className="flex-1 flex items-stretch">
        
        {/* Properties Listing Panel */}
        <div className={`flex-1 p-6 md:p-12 overflow-y-auto ${showMap ? 'lg:max-w-[60%]' : 'max-w-7xl mx-auto w-full'}`}>
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20 max-w-sm mx-auto space-y-4">
              <AlertCircle className="w-12 h-12 text-[#A78A7F] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#202020]">No Properties Found</h3>
              <p className="text-xs text-stone-500 leading-relaxed">We could not match any listings to your current filters. Try resetting the criteria or clear the search text.</p>
              <button 
                onClick={handleResetFilters}
                className="bg-[#202020] text-white px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Properties Grid/List display */}
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 gap-8' 
                : 'flex flex-col gap-6'
              }>
                {paginatedProperties.map((p) => (
                  <div
                    key={p.id}
                    onMouseEnter={() => setHoveredPropertyId(p.id)}
                    onMouseLeave={() => setHoveredPropertyId(null)}
                    className={`bg-white dark:bg-[#1E1E1E] rounded-3xl border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover overflow-hidden group flex ${
                      viewMode === 'grid' ? 'flex-col' : 'flex-col sm:flex-row h-auto sm:h-56'
                    }`}
                  >
                    {/* Image Block */}
                    <div className={`relative overflow-hidden shrink-0 ${viewMode === 'grid' ? 'h-52 w-full' : 'h-56 sm:h-full w-full sm:w-60'}`}>
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 bg-white/95 dark:bg-[#202020]/95 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#A78A7F]">
                        {p.type}
                      </span>
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <button
                          onClick={() => toggleFavorite(p.id)}
                          className="bg-white/90 dark:bg-[#202020]/90 p-2 rounded-full hover:bg-white text-stone-600"
                        >
                          <Heart className={`w-3.5 h-3.5 ${favorites.includes(p.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                        <button
                          onClick={() => toggleCompare(p)}
                          className="bg-white/90 dark:bg-[#202020]/90 p-2 rounded-full hover:bg-white text-stone-600"
                        >
                          <ArrowRightLeft className={`w-3.5 h-3.5 ${compareCart.some(i => i.id === p.id) ? 'text-[#D8C3A5]' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Content Block */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1 text-[10px] text-stone-400">
                          <MapPin className="w-3 h-3" />
                          <span>{p.location}</span>
                        </div>
                        <Link
                          to={`/properties/${p.id}`}
                          className="block font-serif text-lg text-[#202020] dark:text-[#F8F6F3] hover:text-[#A78A7F] transition-colors line-clamp-1"
                        >
                          {p.title}
                        </Link>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 font-light line-clamp-2">
                          {p.description}
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-stone-500 border-t pt-3 text-[11px]">
                        {p.bedrooms !== undefined && (
                          <span>{p.bedrooms} Beds</span>
                        )}
                        {p.bathrooms !== undefined && (
                          <span>{p.bathrooms} Baths</span>
                        )}
                        <span>{p.area.toLocaleString()} sq ft</span>
                      </div>

                      <div className="flex justify-between items-center pt-1 border-t border-stone-100">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-[#A78A7F]">
                            ${(p.price / 1000000).toFixed(2)}M
                          </p>
                        </div>
                        <Link
                          to={`/properties/${p.id}`}
                          className="text-[10px] font-bold uppercase tracking-wider text-[#202020] dark:text-[#F8F6F3] hover:text-[#A78A7F]"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 pt-12">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="px-4 py-2 text-xs border rounded-xl text-stone-600 disabled:opacity-40"
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`w-8 h-8 text-xs font-semibold rounded-xl border flex items-center justify-center ${
                        currentPage === idx + 1
                          ? 'bg-[#202020] text-white border-transparent'
                          : 'bg-white dark:bg-[#1E1E1E] text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    className="px-4 py-2 text-xs border rounded-xl text-stone-600 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Map Simulator Panel */}
        {showMap && (
          <div className="hidden lg:block lg:w-[40%] bg-stone-200 border-l border-stone-300/40 relative">
            <div className="absolute inset-0 bg-[#F4F1EC] dark:bg-stone-950/20 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              {/* Fake Map Grid lines */}
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(#202020 1px, transparent 0)',
                backgroundSize: '24px 24px'
              }}></div>

              {/* Simulated Map Pins */}
              {filteredProperties.map((p) => {
                const isActive = hoveredPropertyId === p.id;
                // Calculate pseudo offsets based on coords to render visually on screen
                const topVal = 40 + ((p.coordinates.lat - 34) * 30) % 50;
                const leftVal = 30 + ((p.coordinates.lng + 118) * 30) % 65;

                return (
                  <div
                    key={p.id}
                    className="absolute transition-all duration-300 flex flex-col items-center"
                    style={{ top: `${topVal}%`, left: `${leftVal}%` }}
                  >
                    <div 
                      className={`px-3 py-1.5 rounded-xl border shadow-lg text-[10px] font-bold transition-all duration-300 flex items-center gap-1 ${
                        isActive 
                          ? 'bg-[#202020] text-white border-[#D8C3A5] scale-110 z-10' 
                          : 'bg-white dark:bg-[#1E1E1E] text-stone-800 dark:text-[#F8F6F3] border-stone-300'
                      }`}
                    >
                      <MapPin className={`w-3.5 h-3.5 ${isActive ? 'text-[#D8C3A5]' : 'text-stone-400'}`} />
                      <span>${(p.price / 1000000).toFixed(1)}M</span>
                    </div>
                    {/* Pin tail */}
                    <div className="w-1.5 h-1.5 bg-[#202020] rotate-45 -mt-0.5"></div>
                  </div>
                );
              })}

              <div className="relative z-10 max-w-xs space-y-2 bg-white/90 p-6 rounded-2xl border shadow-2xl">
                <Map className="w-6 h-6 text-[#A78A7F] mx-auto animate-float" />
                <h4 className="font-serif text-sm font-semibold">Interactive Map Simulator</h4>
                <p className="text-[10px] text-stone-500 leading-relaxed">Rendering live cluster zones matching your budget limits. Drag to zoom is simulated dynamically.</p>
                <div className="flex gap-2 justify-center pt-2">
                  <button className="bg-stone-200 px-3 py-1 rounded text-[10px] font-bold text-stone-700">Zoom In</button>
                  <button className="bg-stone-200 px-3 py-1 rounded text-[10px] font-bold text-stone-700">Zoom Out</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
export default Properties;
