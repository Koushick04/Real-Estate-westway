import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db, Property, Agent } from '../data/mockDb';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, Heart, Calendar, Inbox, CheckCircle2, AlertCircle, 
  Trash2, Sparkles, Building, ArrowUpRight, Scale, Users, TrendingUp 
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { currentUser, favorites, toggleFavorite, addNotification } = useApp();
  const navigate = useNavigate();

  // Route protection - if user is not logged in, redirect to home
  useEffect(() => {
    if (!currentUser) {
      navigate('/');
      addNotification("Please sign in to access the portal dashboard", "warning");
    }
  }, [currentUser, navigate]);

  // Appointments (Visits) state loaded from localStorage
  const [appointments, setAppointments] = useState<any[]>([]);
  // Listings state loaded from localStorage for editing/approval
  const [properties, setProperties] = useState<Property[]>([]);
  // Inquiries list
  const [inquiries, setInquiries] = useState<any[]>([]);

  useEffect(() => {
    const apps = localStorage.getItem('wsr_appointments') 
      ? JSON.parse(localStorage.getItem('wsr_appointments')!) 
      : [];
    setAppointments(apps);

    setProperties(db.getProperties());
    setInquiries(db.getInquiries());
  }, []);

  if (!currentUser) return null;

  const handleApproveListing = (propId: string) => {
    const updated = properties.map(p => {
      if (p.id === propId) {
        return { ...p, status: 'available' as const };
      }
      return p;
    });
    setProperties(updated);
    db.saveProperties(updated);
    addNotification("Listing approved and published to catalog!", "success");
  };

  const handleCancelVisit = (appId: string) => {
    const updated = appointments.filter(a => a.id !== appId);
    setAppointments(updated);
    localStorage.setItem('wsr_appointments', JSON.stringify(updated));
    addNotification("Viewing reservation cancelled", "info");
  };

  // -------------------------------------------------------------
  // ANALYTICS DATA FOR ADMIN CHARTS (RECHARTS)
  // -------------------------------------------------------------
  const transactionData = [
    { name: 'Jan', volume: 2.4 },
    { name: 'Feb', volume: 3.1 },
    { name: 'Mar', volume: 1.8 },
    { name: 'Apr', volume: 4.5 },
    { name: 'May', volume: 5.2 },
    { name: 'Jun', volume: 6.8 },
  ];

  const registrationData = [
    { name: 'Jan', users: 120 },
    { name: 'Feb', users: 190 },
    { name: 'Mar', users: 240 },
    { name: 'Apr', users: 310 },
    { name: 'May', users: 450 },
    { name: 'Jun', users: 580 },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12">
      
      {/* Dashboard Subheader */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b pb-6 mb-10 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Secure User Portal</span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light capitalize">
            {currentUser.role} Dashboard
          </h1>
          <p className="text-xs text-stone-500 font-light mt-0.5">Logged in as: <strong>{currentUser.name} ({currentUser.email})</strong></p>
        </div>
        <div className="bg-[#D8C3A5]/20 text-[#A78A7F] border border-[#D8C3A5]/40 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 self-start md:self-center">
          <Sparkles className="w-4 h-4" />
          <span>Vetted Authority Status</span>
        </div>
      </div>

      {/* RENDER BUYER PANEL */}
      {currentUser.role === 'buyer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Favorites List */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] flex items-center gap-2 border-b pb-2">
              <Heart className="w-5 h-5 text-red-500" />
              <span>Favorited Listings ({favorites.length})</span>
            </h3>

            {favorites.length === 0 ? (
              <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl text-center space-y-2 border">
                <p className="text-xs text-stone-400 font-light">Your favorites drawer is currently empty.</p>
                <Link to="/properties" className="inline-block text-xs font-bold text-[#A78A7F] underline uppercase">
                  Browse Properties
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {properties
                  .filter((p) => favorites.includes(p.id))
                  .map((p) => (
                    <div key={p.id} className="bg-white dark:bg-[#1E1E1E] p-4 rounded-3xl border border-stone-200/50 flex gap-3 group relative">
                      <img src={p.images[0]} alt="" className="w-20 h-20 object-cover rounded-xl shrink-0" />
                      <div className="flex-1 min-w-0">
                        <Link to={`/properties/${p.id}`} className="font-serif text-sm font-semibold hover:text-[#A78A7F] line-clamp-1">{p.title}</Link>
                        <p className="text-[10px] text-stone-400 line-clamp-1 mt-0.5">{p.location}</p>
                        <p className="text-xs font-bold text-[#A78A7F] mt-1">${(p.price / 1000000).toFixed(2)}M</p>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(p.id)}
                        className="absolute top-2 right-2 text-stone-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Booked Viewing Appointments */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] flex items-center gap-2 border-b pb-2">
              <Calendar className="w-5 h-5 text-[#A78A7F]" />
              <span>Booked Viewings ({appointments.length})</span>
            </h3>

            {appointments.length === 0 ? (
              <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl text-center space-y-2 border">
                <p className="text-xs text-stone-400 font-light">No viewings scheduled yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {appointments.map((app) => (
                  <div key={app.id} className="bg-white dark:bg-[#1E1E1E] p-5 rounded-3xl border border-stone-200/50 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-stone-800 dark:text-stone-200">{app.propertyTitle}</h4>
                        <p className="text-[10px] text-stone-400 uppercase tracking-wider mt-0.5">Agent: {app.agentName}</p>
                      </div>
                      <span className="bg-[#D8C3A5]/25 text-[#A78A7F] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                        {app.type}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-stone-500 pt-2 border-t border-stone-100">
                      <span>{app.date} at {app.time}</span>
                      <button 
                        onClick={() => handleCancelVisit(app.id)}
                        className="text-red-500 hover:underline font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* RENDER SELLER PANEL */}
      {currentUser.role === 'seller' && (
        <div className="space-y-8">
          <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2">
            Your Listed Properties
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vetted properties */}
            {properties
              .filter(p => p.status === 'available')
              .slice(0, 1)
              .map(p => (
                <div key={p.id} className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 flex gap-4 relative">
                  <img src={p.images[0]} alt="" className="w-24 h-24 object-cover rounded-xl" />
                  <div>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded">Live & Published</span>
                    <h4 className="font-serif text-lg font-semibold mt-1">{p.title}</h4>
                    <p className="text-xs text-[#A78A7F] font-bold mt-1">${(p.price / 1000000).toFixed(2)}M</p>
                  </div>
                </div>
              ))}

            {/* Pending properties */}
            {properties
              .filter(p => p.status === 'pending')
              .map(p => (
                <div key={p.id} className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 flex gap-4 relative">
                  <img src={p.images[0]} alt="" className="w-24 h-24 object-cover rounded-xl" />
                  <div>
                    <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Pending Verification</span>
                    </span>
                    <h4 className="font-serif text-lg font-semibold mt-1">{p.title}</h4>
                    <p className="text-xs text-[#A78A7F] font-bold mt-1">${(p.price / 1000000).toFixed(2)}M</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* RENDER AGENT PANEL */}
      {currentUser.role === 'agent' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Managed properties list */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2 flex items-center gap-2">
              <Building className="w-5 h-5" />
              <span>Assigned Listings Under Management</span>
            </h3>

            <div className="space-y-4">
              {properties
                .filter(p => p.agentId === currentUser.agentId)
                .map(p => (
                  <div key={p.id} className="bg-white dark:bg-[#1E1E1E] p-5 rounded-3xl border border-stone-200/55 flex items-center justify-between gap-4">
                    <div className="flex gap-3">
                      <img src={p.images[0]} alt="" className="w-16 h-16 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-serif text-base font-semibold">{p.title}</h4>
                        <p className="text-xs text-stone-400">{p.location}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#A78A7F]">${(p.price / 1000000).toFixed(2)}M</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Leads Inbox */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2 flex items-center gap-2">
              <Inbox className="w-5 h-5 text-[#A78A7F]" />
              <span>Direct Customer Leads</span>
            </h3>

            <div className="bg-white dark:bg-[#1E1E1E] p-5 rounded-3xl border border-stone-200 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold">Charlotte & Daniel Sterling</h4>
                  <p className="text-[10px] text-stone-400">c.sterling@design.com</p>
                </div>
                <span className="bg-stone-100 text-stone-700 text-[9px] uppercase font-bold px-2 py-0.5 rounded">Unread</span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed italic">
                "Hello, we are interested in checking the floor plan layout of the Brutalist Concrete office this Thursday. Is a 3D video walk possible?"
              </p>
              <button 
                onClick={() => addNotification("Simulating message reply drawer...", "info")}
                className="text-xs text-[#A78A7F] font-bold hover:underline"
              >
                Reply via Hub
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RENDER ADMIN PANEL */}
      {currentUser.role === 'admin' && (
        <div className="space-y-12">
          
          {/* Statistics Recharts Block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 1 */}
            <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-[32px] border border-stone-200/50 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-semibold flex items-center gap-1.5 text-[#202020] dark:text-[#F8F6F3]">
                <TrendingUp className="w-5 h-5 text-[#A78A7F]" />
                <span>Monthly Transaction Volume ($ Millions)</span>
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={transactionData}>
                    <defs>
                      <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D8C3A5" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#D8C3A5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                    <XAxis dataKey="name" stroke="#A78A7F" />
                    <YAxis stroke="#A78A7F" />
                    <Tooltip />
                    <Area type="monotone" dataKey="volume" stroke="#A78A7F" fillOpacity={1} fill="url(#colorVolume)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2 */}
            <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-[32px] border border-stone-200/50 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-semibold flex items-center gap-1.5 text-[#202020] dark:text-[#F8F6F3]">
                <Users className="w-5 h-5 text-[#A78A7F]" />
                <span>Vetted Buyer Registrations</span>
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={registrationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                    <XAxis dataKey="name" stroke="#A78A7F" />
                    <YAxis stroke="#A78A7F" />
                    <Tooltip />
                    <Bar dataKey="users" fill="#202020" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Pending Submissions Queue */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#202020] dark:text-[#F8F6F3] border-b pb-2 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#A78A7F]" />
              <span>Pending Deed Approvals Queue</span>
            </h3>

            {properties.filter((p) => p.status === 'pending').length === 0 ? (
              <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl text-center border">
                <p className="text-xs text-stone-400">All submissions are active. No properties are pending.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {properties
                  .filter((p) => p.status === 'pending')
                  .map((p) => (
                    <div key={p.id} className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      <div className="flex gap-4">
                        <img src={p.images[0]} alt="" className="w-20 h-20 object-cover rounded-xl" />
                        <div>
                          <h4 className="font-serif text-base font-semibold">{p.title}</h4>
                          <p className="text-xs text-stone-400">{p.location} • {p.area.toLocaleString()} sq ft</p>
                          <p className="text-xs font-bold text-[#A78A7F] mt-1">${(p.price / 1000000).toFixed(2)}M</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApproveListing(p.id)}
                          className="bg-[#A78A7F] hover:bg-[#202020] hover:text-white text-white px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider"
                        >
                          Approve Deed
                        </button>
                        <button
                          onClick={() => {
                            const updated = properties.filter((item) => item.id !== p.id);
                            setProperties(updated);
                            db.saveProperties(updated);
                            addNotification("Listing rejected and deleted", "warning");
                          }}
                          className="text-xs text-red-500 font-semibold px-4 py-2 hover:underline"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
export default Dashboard;
