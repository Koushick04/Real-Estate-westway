import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db } from '../data/mockDb';
import { 
  Building, MapPin, Image, ClipboardCheck, ArrowLeft, ArrowRight, 
  Check, FilePlus2, Sparkles, Map 
} from 'lucide-react';

export const SellProperty: React.FC = () => {
  const { currentUser, addNotification } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Form State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState<'villa' | 'apartment' | 'land' | 'commercial' | 'farm house' | 'office' | 'warehouse' | 'plot'>('villa');
  const [category, setCategory] = useState('Buy');
  const [area, setArea] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [location, setLocation] = useState('');
  const [lat, setLat] = useState('34.02');
  const [lng, setLng] = useState('-118.77');
  const [description, setDescription] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80');

  const amenitiesList = [
    "Infinity Pool", "Wine Cellar", "Smart Home Integration", 
    "Concierge Service", "Circadian Lighting System", "Wood-fired Sauna",
    "Private Elevator Access", "Ocean View", "Solar Roof Integration"
  ];

  const handleAmenityToggle = (amenity: string) => {
    setAmenities(prev =>
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handleNextStep = () => {
    if (step === 1 && (!title || !price || !area)) {
      addNotification("Please fill in all foundation fields", "warning");
      return;
    }
    if (step === 2 && !location) {
      addNotification("Please provide a neighborhood location", "warning");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedPrice = Number(price);
    const formattedArea = Number(area);

    if (isNaN(formattedPrice) || isNaN(formattedArea)) {
      addNotification("Please enter valid numeric values for price and area", "warning");
      return;
    }

    const payload = {
      title,
      price: formattedPrice,
      type,
      category,
      location,
      coordinates: { lat: Number(lat), lng: Number(lng) },
      area: formattedArea,
      bedrooms: bedrooms ? Number(bedrooms) : undefined,
      bathrooms: bathrooms ? Number(bathrooms) : undefined,
      description,
      amenities,
      images: [imageUrl],
      nearbyPlaces: [
        { name: "Local Public School", distance: "1.0 miles", type: "School" },
        { name: "Metro Station Hub", distance: "1.5 miles", type: "Metro" }
      ],
      agentId: "agent-1",
      yearBuilt: new Date().getFullYear(),
      roi: 6.5,
      taxEstimation: Math.floor(formattedPrice * 0.01)
    };

    db.addProperty(payload);
    addNotification("Listing submitted successfully! Subject to admin deed validation.", "success");
    
    // Redirect to dashboard or properties
    if (currentUser) {
      navigate('/dashboard');
    } else {
      navigate('/properties');
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-6">
      
      {/* Page Title */}
      <div className="text-center mb-12 space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Listings Escrow</span>
        <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Sell Your Property</h1>
        <p className="text-xs text-stone-500 font-light max-w-md mx-auto">
          West Way Realty operates as a secure intermediary. Follow our 4-step wizard to upload details for developer review.
        </p>
      </div>

      {/* Steps Indicator Bar */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-6 mb-10 text-xs font-semibold text-stone-400">
        <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#A78A7F]' : ''}`}>
          <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center border-[#A78A7F]">1</span>
          <span className="hidden sm:inline">Foundation</span>
        </div>
        <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#A78A7F]' : ''}`}>
          <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center border-[#D8C3A5]">2</span>
          <span className="hidden sm:inline">Location</span>
        </div>
        <div className={`flex items-center gap-2 ${step >= 3 ? 'text-[#A78A7F]' : ''}`}>
          <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center border-[#D8C3A5]">3</span>
          <span className="hidden sm:inline">Blueprints</span>
        </div>
        <div className={`flex items-center gap-2 ${step >= 4 ? 'text-[#A78A7F]' : ''}`}>
          <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center border-[#D8C3A5]">4</span>
          <span className="hidden sm:inline">Review & Submit</span>
        </div>
      </div>

      {/* Multi Step Form Card */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl p-8 border border-stone-200/50 dark:border-stone-800/80 shadow-md">
        
        {/* Step 1: Foundation Details */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-serif text-xl font-semibold text-[#202020] flex items-center gap-2">
              <Building className="w-5 h-5 text-[#A78A7F]" />
              <span>Step 1: Property Foundation</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Property Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modernist Gotland Barn House"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                >
                  <option value="Buy">For Sale (Buy)</option>
                  <option value="Rent">For Lease (Rent)</option>
                  <option value="Land">Development Land</option>
                  <option value="Commercial">Commercial Asset</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Intermediate Price ($)</label>
                <input
                  type="number"
                  required
                  placeholder="Price in USD"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Property Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                >
                  <option value="villa">Villa & Estate</option>
                  <option value="apartment">Apartment</option>
                  <option value="land">Raw Land plot</option>
                  <option value="commercial">Commercial</option>
                  <option value="farm house">Meadow Farm House</option>
                  <option value="office">Atelier Office</option>
                  <option value="warehouse">Industrial Warehouse</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Area Size (sq ft)</label>
                <input
                  type="number"
                  required
                  placeholder="Total square feet"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                />
              </div>

              {type !== 'land' && type !== 'warehouse' && type !== 'plot' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Beds</label>
                    <input
                      type="number"
                      placeholder="Beds"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Baths</label>
                    <input
                      type="number"
                      placeholder="Baths"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 2: Location Mapping */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-serif text-xl font-semibold text-[#202020] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#A78A7F]" />
              <span>Step 2: Location Mapping</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-3">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Neighborhood / City</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Södermalm, Stockholm"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Latitude Coords</label>
                <input
                  type="text"
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Longitude Coords</label>
                <input
                  type="text"
                  value={lng}
                  onChange={(e) => setLng(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => addNotification(`Coordinates pinned at [Lat: ${lat}, Lng: ${lng}]`, "success")}
                  className="w-full bg-[#202020] text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-stone-850"
                >
                  <Map className="w-4 h-4 text-[#D8C3A5]" />
                  <span>Pin Map Location</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Media Upload */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-serif text-xl font-semibold text-[#202020] flex items-center gap-2">
              <Image className="w-5 h-5 text-[#A78A7F]" />
              <span>Step 3: Architectural Media</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Primary Catalog Image URL</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
                />
              </div>

              {/* Fake upload areas */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-stone-200 rounded-3xl p-6 text-center space-y-2 hover:border-[#D8C3A5] transition-colors cursor-pointer">
                  <FilePlus2 className="w-8 h-8 text-stone-400 mx-auto" />
                  <h4 className="text-xs font-bold text-stone-600">Upload Floor Blueprint</h4>
                  <p className="text-[10px] text-stone-400">PDF, JPEG files up to 10MB</p>
                </div>

                <div className="border-2 border-dashed border-stone-200 rounded-3xl p-6 text-center space-y-2 hover:border-[#D8C3A5] transition-colors cursor-pointer">
                  <FilePlus2 className="w-8 h-8 text-stone-400 mx-auto" />
                  <h4 className="text-xs font-bold text-stone-600">Upload Deed Document</h4>
                  <p className="text-[10px] text-stone-400">Land registries, tax sheets</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Checklist & Review */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="font-serif text-xl font-semibold text-[#202020] flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[#A78A7F]" />
              <span>Step 4: Amenities & Review</span>
            </h3>

            {/* Checklist */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Tag Key Amenities</label>
              <div className="flex flex-wrap gap-2.5">
                {amenitiesList.map((a, idx) => {
                  const isSelected = amenities.includes(a);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAmenityToggle(a)}
                      className={`text-xs px-3.5 py-1.5 rounded-full border transition-all duration-300 flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#A78A7F] text-white border-transparent'
                          : 'bg-[#F8F6F3] border-stone-200 text-stone-600 hover:border-[#D8C3A5]'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                      <span>{a}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Final descriptions */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">Architectural Rationale</label>
              <textarea
                rows={4}
                required
                placeholder="Detail the materials used (limestone, Shou Sugi Ban cedar), soundproofing insulation level, and architectural team involved."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#F8F6F3] border border-stone-200 px-4 py-2.5 text-xs rounded-xl focus:outline-none focus:border-[#D8C3A5]"
              ></textarea>
            </div>
          </div>
        )}

        {/* Navigation Buttons footer */}
        <div className="flex items-center justify-between border-t border-stone-100 pt-6 mt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-850"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="bg-[#202020] text-white px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-stone-850 flex items-center gap-1"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-[#A78A7F] text-white px-8 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#202020] transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Submit Property Listing</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
export default SellProperty;
