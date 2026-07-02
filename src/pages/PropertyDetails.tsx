import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db, Property, Agent } from '../data/mockDb';
import { 
  MapPin, Bed, Bath, Move, Heart, ArrowRightLeft, FileDown, Calendar, 
  Phone, Mail, MessageCircle, DollarSign, Percent, ShieldCheck, ChevronRight,
  Compass
} from 'lucide-react';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleFavorite, favorites, toggleCompare, compareCart, addNotification, currentUser } = useApp();

  const [property, setProperty] = useState<Property | null>(null);
  const [agent, setAgent] = useState<Agent | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Tabs: Gallery vs 360 Tour vs Video vs Floor Plan
  const [activeMediaTab, setActiveMediaTab] = useState<'gallery' | 'tour' | 'video' | 'floorplan'>('gallery');

  // Booking Visit Form state
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitType, setVisitType] = useState<'physical' | 'virtual'>('physical');

  // Mortgage Calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(4.2);
  const [loanTerm, setLoanTerm] = useState(30);

  useEffect(() => {
    if (id) {
      const properties = db.getProperties();
      const match = properties.find((p) => p.id === id);
      if (match) {
        setProperty(match);
        const agents = db.getAgents();
        const agentMatch = agents.find((a) => a.id === match.agentId);
        if (agentMatch) {
          setAgent(agentMatch);
        }
      } else {
        navigate('/404');
      }
    }
  }, [id, navigate]);

  if (!property || !agent) return <div className="py-40 text-center font-serif">Loading...</div>;

  // Mortgage calculation helper
  const calculateEMI = () => {
    const principal = property.price * (1 - downPaymentPercent / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (monthlyRate === 0) return principal / numberOfPayments;

    const emi = 
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    return emi;
  };

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitDate || !visitTime) {
      addNotification("Please select date and time", "warning");
      return;
    }

    // Save booked appointment to local storage
    const savedAppointments = localStorage.getItem('wsr_appointments')
      ? JSON.parse(localStorage.getItem('wsr_appointments')!)
      : [];

    const newAppointment = {
      id: `app-${Date.now()}`,
      propertyId: property.id,
      propertyTitle: property.title,
      agentName: agent.name,
      date: visitDate,
      time: visitTime,
      type: visitType,
      buyerEmail: currentUser?.email || 'guest@example.com',
      status: 'pending',
    };

    savedAppointments.push(newAppointment);
    localStorage.setItem('wsr_appointments', JSON.stringify(savedAppointments));
    addNotification(`Visit requested on ${visitDate} at ${visitTime}.`, "success");
    setVisitDate('');
    setVisitTime('');
  };

  const handleDownloadBrochure = () => {
    addNotification("Downloading architectural brochure PDF...", "success");
  };

  const emiVal = calculateEMI();

  return (
    <div className="pt-24 pb-20">
      
      {/* Breadcrumb path */}
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center gap-1.5 text-xs text-stone-500 uppercase tracking-wider">
        <Link to="/" className="hover:text-stone-850">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/properties" className="hover:text-stone-850">Properties</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#A78A7F] font-semibold line-clamp-1">{property.title}</span>
      </nav>

      {/* 1. Gallery Slideshow Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-4">
        {/* Tab triggers */}
        <div className="flex border-b border-stone-200 mb-4 text-xs font-semibold uppercase tracking-widest gap-6 py-2">
          <button 
            onClick={() => setActiveMediaTab('gallery')}
            className={`pb-2 border-b-2 transition-all ${activeMediaTab === 'gallery' ? 'border-[#A78A7F] text-[#202020]' : 'border-transparent text-stone-400'}`}
          >
            Photos
          </button>
          <button 
            onClick={() => setActiveMediaTab('tour')}
            className={`pb-2 border-b-2 transition-all ${activeMediaTab === 'tour' ? 'border-[#A78A7F] text-[#202020]' : 'border-transparent text-stone-400'}`}
          >
            360° Virtual Tour
          </button>
          <button 
            onClick={() => setActiveMediaTab('video')}
            className={`pb-2 border-b-2 transition-all ${activeMediaTab === 'video' ? 'border-[#A78A7F] text-[#202020]' : 'border-transparent text-stone-400'}`}
          >
            HD Walkthrough Video
          </button>
          <button 
            onClick={() => setActiveMediaTab('floorplan')}
            className={`pb-2 border-b-2 transition-all ${activeMediaTab === 'floorplan' ? 'border-[#A78A7F] text-[#202020]' : 'border-transparent text-stone-400'}`}
          >
            Floor Blueprint
          </button>
        </div>

        {/* Media Frame Viewer */}
        <div className="h-[480px] bg-stone-900 rounded-[32px] overflow-hidden relative border shadow-lg">
          {activeMediaTab === 'gallery' && (
            <img
              src={property.images[activeImageIdx]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          )}

          {activeMediaTab === 'tour' && (
            <div className="w-full h-full bg-stone-950 flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
              <Compass className="w-12 h-12 text-[#A78A7F] animate-float" />
              <h3 className="font-serif text-2xl font-light">360° Virtual Experience</h3>
              <p className="text-xs text-stone-400 max-w-sm">Immersive spherical panorama is simulated dynamically. Drag on canvas to orbit spatial structures.</p>
              <button 
                onClick={() => addNotification("Interactive 360 rotation is active.", "info")}
                className="bg-[#D8C3A5] text-[#202020] px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider"
              >
                Initialize Orbit
              </button>
            </div>
          )}

          {activeMediaTab === 'video' && (
            <div className="w-full h-full bg-stone-950 flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
              <div className="bg-white/10 p-5 rounded-full text-[#A78A7F]">
                <Calendar className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-light">Cinematic Walkthrough</h3>
              <p className="text-xs text-stone-400 max-w-sm">Watch the drone canyon sweep and architectural light profiling video for this listing.</p>
              <button 
                onClick={() => addNotification("Launching video stream...", "info")}
                className="bg-[#202020] border border-stone-800 text-white px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider"
              >
                Play Walkthrough
              </button>
            </div>
          )}

          {activeMediaTab === 'floorplan' && (
            <div className="w-full h-full bg-[#F8F6F3] flex items-center justify-center p-6">
              <img
                src={property.floorPlanUrl || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"}
                alt="Floor Plan Blueprint"
                className="max-h-full object-contain mix-blend-multiply opacity-80"
              />
            </div>
          )}

          {/* Quick info badges overlay */}
          <div className="absolute bottom-6 left-6 flex items-center gap-3">
            <span className="bg-[#202020]/90 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
              {property.type} • {property.category}
            </span>
            <span className="bg-[#D8C3A5]/90 text-[#202020] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
              ${(property.price / 1000000).toFixed(2)}M
            </span>
          </div>

          {/* Favorites toggle overlay */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(property.id)}
              className="bg-white/90 dark:bg-[#202020]/90 p-3 rounded-full hover:bg-white text-stone-600 shadow-md"
            >
              <Heart className={`w-5 h-5 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button
              onClick={() => toggleCompare(property)}
              className="bg-white/90 dark:bg-[#202020]/90 p-3 rounded-full hover:bg-white text-stone-600 shadow-md"
            >
              <ArrowRightLeft className={`w-5 h-5 ${compareCart.some(i => i.id === property.id) ? 'text-[#D8C3A5]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Thumbnail Indicator List */}
        {activeMediaTab === 'gallery' && (
          <div className="flex gap-4 mt-4 overflow-x-auto py-1">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`w-28 h-20 rounded-xl overflow-hidden border-2 shrink-0 ${activeImageIdx === idx ? 'border-[#A78A7F]' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 2. Main content split */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Info Panel */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Header titles */}
          <div className="space-y-4">
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light leading-tight">{property.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-500">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#A78A7F]" /> {property.location}</span>
              {property.bedrooms !== undefined && (
                <span>• {property.bedrooms} Bedrooms</span>
              )}
              {property.bathrooms !== undefined && (
                <span>• {property.bathrooms} Bathrooms</span>
              )}
              <span>• {property.area.toLocaleString()} sq ft</span>
              {property.yearBuilt && (
                <span>• Built {property.yearBuilt}</span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2">Architectural Blueprint</h3>
            <p className="text-sm text-stone-500 dark:text-stone-400 font-light leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities checklist */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2">Curated Conveniences</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-stone-600 dark:text-stone-400 font-medium">
              {property.amenities.map((a, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#A78A7F] rounded-full"></div>
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby places */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2">Proximity Connections</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.nearbyPlaces.map((place, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-white dark:bg-[#1E1E1E] rounded-2xl border border-stone-200/50 dark:border-stone-800/80 text-xs">
                  <div>
                    <h4 className="font-semibold text-stone-800 dark:text-stone-200">{place.name}</h4>
                    <p className="text-[10px] text-stone-400 uppercase tracking-wider mt-0.5">{place.type}</p>
                  </div>
                  <span className="text-[#A78A7F] font-bold">{place.distance}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar widgets */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Vetted Agent details card */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 border border-stone-200/50 dark:border-stone-800/80 shadow-md space-y-6">
            <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3]">Listing Advisory</h3>
            
            <div className="flex items-center gap-4">
              <img
                src={agent.image}
                alt={agent.name}
                className="w-16 h-16 rounded-full object-cover border border-[#D8C3A5]"
              />
              <div>
                <h4 className="font-serif text-base font-semibold text-[#202020] dark:text-[#F8F6F3]">{agent.name}</h4>
                <p className="text-xs text-[#A78A7F]">{agent.role}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">Rating: {agent.rating} ({agent.reviewsCount} reviews)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <a
                href={`tel:${agent.phone}`}
                className="flex items-center justify-center gap-1.5 py-3 border border-stone-200 rounded-xl hover:bg-stone-50 transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-stone-400" />
                <span>Call Advisor</span>
              </a>
              <a
                href={agent.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl transition-colors font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={handleDownloadBrochure}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300"
            >
              <FileDown className="w-4 h-4" />
              <span>Download brochure</span>
            </button>
          </div>

          {/* Book physical/virtual Visit form */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 border border-stone-200/50 dark:border-stone-800/80 shadow-md space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3]">Schedule Viewing</h3>
            
            <form onSubmit={handleBookVisit} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Viewing Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setVisitType('physical')}
                    className={`py-2 rounded-xl text-xs font-semibold transition-colors ${visitType === 'physical' ? 'bg-[#202020] text-white' : 'bg-stone-100 text-stone-600'}`}
                  >
                    Physical visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitType('virtual')}
                    className={`py-2 rounded-xl text-xs font-semibold transition-colors ${visitType === 'virtual' ? 'bg-[#202020] text-white' : 'bg-stone-100 text-stone-600'}`}
                  >
                    Virtual 3D tour
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Pick Date</label>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Select Time Slot</label>
                <select
                  required
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                >
                  <option value="">Choose Time</option>
                  <option value="10:00 AM">10:00 AM - 11:30 AM</option>
                  <option value="02:00 PM">02:00 PM - 03:30 PM</option>
                  <option value="04:30 PM">04:30 PM - 06:00 PM</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#A78A7F] hover:bg-[#202020] hover:text-white text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Viewing</span>
              </button>
            </form>
          </div>

          {/* Mortgage EMI Estimator */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 border border-stone-200/50 dark:border-stone-800/80 shadow-md space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3] flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-[#A78A7F]" />
              <span>Mortgage Estimator</span>
            </h3>

            <div className="space-y-3.5">
              {/* Down payment percentage */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Down Payment: {downPaymentPercent}%</span>
                  <span className="font-bold">${((property.price * downPaymentPercent) / 100).toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#A78A7F]"
                />
              </div>

              {/* Interest rate slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Interest rate</span>
                  <span className="font-bold">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#A78A7F]"
                />
              </div>

              {/* Loan Term dropdown */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Mortgage Term</label>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full bg-[#F8F6F3] border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                >
                  <option value={15}>15 Years</option>
                  <option value={20}>20 Years</option>
                  <option value={30}>30 Years</option>
                </select>
              </div>

              {/* Projected calculation display */}
              <div className="bg-[#F8F6F3] dark:bg-stone-900 p-4 rounded-2xl border text-center space-y-1">
                <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Estimated Installment</p>
                <p className="text-xl font-bold text-[#A78A7F]">${Math.floor(emiVal).toLocaleString()} <span className="text-xs text-stone-400">/ mo</span></p>
              </div>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
};
export default PropertyDetails;
