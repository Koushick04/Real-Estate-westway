import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { db, Agent } from '../data/mockDb';
import { Phone, Mail, MessageSquare, Calendar, Star, X, Check, Award } from 'lucide-react';

export const Agents: React.FC = () => {
  const { addNotification } = useApp();
  const agents = db.getAgents();

  // Booking Modal States
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('');
  const [bookSubject, setBookSubject] = useState('Consultation');

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookDate || !bookTime) return;

    addNotification(`Virtual meeting scheduled with ${selectedAgent?.name} on ${bookDate} at ${bookTime}`, "success");
    setSelectedAgent(null);
    setBookDate('');
    setBookTime('');
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12">
      {/* Header */}
      <div className="max-w-2xl mb-16 space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Vetted Advisors</span>
        <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Meet Our Team</h1>
        <p className="text-xs text-stone-500 font-light">
          West Way hosts a boutique directory of credentialed intermediaries speaking English, Swedish, German, Russian, and Spanish.
        </p>
      </div>

      {/* Agents Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {agents.map((a) => (
          <div 
            key={a.id}
            className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-stone-200/50 dark:border-stone-800/80 shadow-sm overflow-hidden luxury-card-hover flex flex-col justify-between"
          >
            {/* Thumbnail */}
            <div className="h-64 relative overflow-hidden">
              <img
                src={a.image}
                alt={a.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-[#202020]/95 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#A78A7F] flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#A78A7F] text-transparent" />
                <span>{a.rating} ({a.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Information */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <h3 className="font-serif text-lg font-bold text-[#202020] dark:text-[#F8F6F3]">{a.name}</h3>
                <p className="text-xs text-[#A78A7F] font-medium">{a.role}</p>
                <div className="text-[10px] text-stone-400 space-y-0.5">
                  <p>Experience: <strong>{a.experience}</strong></p>
                  <p>Languages: <strong>{a.languages.join(', ')}</strong></p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-2 pt-2">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={`tel:${a.phone}`}
                    className="flex items-center justify-center gap-1 py-2 border border-stone-200 dark:border-stone-800 rounded-xl hover:bg-stone-50 transition-colors font-medium text-[#202020] dark:text-[#F8F6F3]"
                  >
                    <Phone className="w-3.5 h-3.5 text-stone-400" />
                    <span>Call</span>
                  </a>
                  <a
                    href={a.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 py-2 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 hover:bg-emerald-100 rounded-xl transition-colors font-medium"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <button
                  onClick={() => setSelectedAgent(a)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all duration-300"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book meeting</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal Overlay */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#F8F6F3] rounded-3xl w-full max-w-md p-8 shadow-2xl relative border">
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-6 right-6 text-stone-400 hover:text-stone-750 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-semibold text-[#202020] mb-2">
              Book Consultation
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              Reserve an private video call or office visit with <strong>{selectedAgent.name}</strong>.
            </p>

            <form onSubmit={handleBookMeeting} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Pick Date</label>
                <input
                  type="date"
                  required
                  value={bookDate}
                  onChange={(e) => setBookDate(e.target.value)}
                  className="w-full bg-white border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Select Time Slot</label>
                <select
                  required
                  value={bookTime}
                  onChange={(e) => setBookTime(e.target.value)}
                  className="w-full bg-white border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                >
                  <option value="">Choose Time</option>
                  <option value="09:00 AM">09:00 AM - 10:00 AM</option>
                  <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                  <option value="03:00 PM">03:00 PM - 04:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Consultation Focus</label>
                <select
                  value={bookSubject}
                  onChange={(e) => setBookSubject(e.target.value)}
                  className="w-full bg-white border border-stone-200 px-3 py-2 text-xs rounded-xl focus:outline-none"
                >
                  <option value="Land Vetting">Development Plot Acquisition</option>
                  <option value="Commercial Leases">Commercial Warehouse / Studio Leases</option>
                  <option value="Residential Buy">Residential Estate Purchase</option>
                  <option value="Sell Listing">Listing a New Property</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#202020] text-white py-3 rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-[#D8C3A5]"
              >
                Schedule Video Call
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Agents;
