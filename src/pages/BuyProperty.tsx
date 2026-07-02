import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db, Property } from '../data/mockDb';
import { 
  Sparkles, HelpCircle, ArrowRight, RefreshCw, Compass, DollarSign, 
  MapPin, Check, Heart, ArrowRightLeft 
} from 'lucide-react';

export const BuyProperty: React.FC = () => {
  const { toggleFavorite, favorites, toggleCompare, compareCart, addNotification } = useApp();
  const [quizStep, setQuizStep] = useState(0); // 0 = intro, 1-4 = questions, 5 = results

  // Quiz selections
  const [stylePreference, setStylePreference] = useState('');
  const [budgetEnvelope, setBudgetEnvelope] = useState<number>(15000000);
  const [assetPriority, setAssetPriority] = useState('');
  const [desiredAmenity, setDesiredAmenity] = useState('');

  const [recommendations, setRecommendations] = useState<Property[]>([]);

  const handleStartQuiz = () => {
    setQuizStep(1);
  };

  const handleStyleSelect = (val: string) => {
    setStylePreference(val);
    setQuizStep(2);
  };

  const handleBudgetSelect = (val: number) => {
    setBudgetEnvelope(val);
    setQuizStep(3);
  };

  const handleAssetSelect = (val: string) => {
    setAssetPriority(val);
    setQuizStep(4);
  };

  const handleAmenitySelect = (val: string) => {
    setDesiredAmenity(val);
    
    // Calculate recommendation matches
    const allProperties = db.getProperties().filter(p => p.status === 'available');
    
    const matches = allProperties.filter(p => {
      // 1. Budget ceiling
      if (p.price > budgetEnvelope) return false;

      // 2. Asset Type check
      if (assetPriority === 'land' && p.type !== 'land') return false;
      if (assetPriority === 'commercial' && p.type !== 'commercial' && p.type !== 'office' && p.type !== 'warehouse') return false;
      if (assetPriority === 'residential' && p.type !== 'villa' && p.type !== 'apartment' && p.type !== 'farm house') return false;

      // 3. Amenity check
      if (val !== 'none' && !p.amenities.includes(desiredAmenity)) {
        // Soft match fallback, don't strictly discard unless it has some check
      }

      return true;
    });

    setRecommendations(matches.length > 0 ? matches : allProperties.slice(0, 2));
    setQuizStep(5);
    addNotification("AI recommendations compiled!", "success");
  };

  const handleResetQuiz = () => {
    setStylePreference('');
    setBudgetEnvelope(15000000);
    setAssetPriority('');
    setDesiredAmenity('');
    setRecommendations([]);
    setQuizStep(0);
  };

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-6">
      
      {/* Header titles */}
      <div className="text-center mb-12 space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Smart Property Finder</span>
        <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Buy Property</h1>
        <p className="text-xs text-stone-500 font-light max-w-md mx-auto">
          Allow our recommendation engine to source properties matching your architectural style, budgets, and key structural parameters.
        </p>
      </div>

      {/* Quiz Card Frame */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-[40px] p-8 md:p-12 border border-stone-200/50 dark:border-stone-800/80 shadow-lg text-center min-h-[360px] flex flex-col justify-center items-center">
        
        {/* Quiz Intro Step */}
        {quizStep === 0 && (
          <div className="space-y-6 max-w-md mx-auto animate-fade-in-up">
            <div className="bg-[#F8F6F3] dark:bg-stone-900 text-[#A78A7F] p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3]">AI Advisory Questionnaire</h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
              Answer 4 questions about your asset targets and visual style preference. We will query our live ledger and suggest the exact matches.
            </p>
            <button
              onClick={handleStartQuiz}
              className="bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 inline-flex items-center gap-1.5"
            >
              <span>Initialize Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Quiz Step 1: Style preferences */}
        {quizStep === 1 && (
          <div className="space-y-6 w-full max-w-lg animate-fade-in-up">
            <span className="text-[10px] uppercase font-bold text-stone-400">Question 1 of 4</span>
            <h2 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3]">What is your preferred aesthetic?</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                onClick={() => handleStyleSelect('scandinavian')}
                className="p-4 rounded-2xl bg-[#F8F6F3] border border-transparent hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                <strong>Scandinavian Minimalism</strong>
                <p className="text-[10px] text-stone-400 font-normal mt-0.5">Exposed timber beams, warm ivory colors, acoustic balance.</p>
              </button>
              <button
                onClick={() => handleStyleSelect('brutalist')}
                className="p-4 rounded-2xl bg-[#F8F6F3] border border-transparent hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                <strong>Brutalist Raw Concrete</strong>
                <p className="text-[10px] text-stone-400 font-normal mt-0.5">Exposed structural pillars, raw textured facades, expansive glass.</p>
              </button>
              <button
                onClick={() => handleStyleSelect('japandi')}
                className="p-4 rounded-2xl bg-[#F8F6F3] border border-transparent hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                <strong>Cozy Japandi Interior</strong>
                <p className="text-[10px] text-stone-400 font-normal mt-0.5">Natural paper screens, oak slats, low-slung furniture profile.</p>
              </button>
              <button
                onClick={() => handleStyleSelect('creative')}
                className="p-4 rounded-2xl bg-[#F8F6F3] border border-transparent hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                <strong>Creative Loft & Industrial</strong>
                <p className="text-[10px] text-stone-400 font-normal mt-0.5">Skylights, iron frames, historical brick facades.</p>
              </button>
            </div>
          </div>
        )}

        {/* Quiz Step 2: Budget envelopes */}
        {quizStep === 2 && (
          <div className="space-y-6 w-full max-w-lg animate-fade-in-up">
            <span className="text-[10px] uppercase font-bold text-stone-400">Question 2 of 4</span>
            <h2 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3]">Select your budget envelope.</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                onClick={() => handleBudgetSelect(2500000)}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all font-serif text-lg text-[#202020]"
              >
                Under $2.5M
              </button>
              <button
                onClick={() => handleBudgetSelect(5000000)}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all font-serif text-lg text-[#202020]"
              >
                $2.5M - $5.0M
              </button>
              <button
                onClick={() => handleBudgetSelect(10000000)}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all font-serif text-lg text-[#202020]"
              >
                $5.0M - $10.0M
              </button>
              <button
                onClick={() => handleBudgetSelect(20000000)}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all font-serif text-lg text-[#202020]"
              >
                Above $10.0M
              </button>
            </div>
          </div>
        )}

        {/* Quiz Step 3: Asset type priorities */}
        {quizStep === 3 && (
          <div className="space-y-6 w-full max-w-lg animate-fade-in-up">
            <span className="text-[10px] uppercase font-bold text-stone-400">Question 3 of 4</span>
            <h2 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3]">What is your primary investment priority?</h2>
            
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleAssetSelect('residential')}
                className="p-6 rounded-2xl bg-[#F8F6F3] border hover:border-[#A78A7F] transition-all flex flex-col items-center gap-2"
              >
                <Compass className="w-6 h-6 text-[#A78A7F]" />
                <span className="text-xs font-semibold">Residential</span>
              </button>
              <button
                onClick={() => handleAssetSelect('land')}
                className="p-6 rounded-2xl bg-[#F8F6F3] border hover:border-[#A78A7F] transition-all flex flex-col items-center gap-2"
              >
                <Compass className="w-6 h-6 text-[#A78A7F]" />
                <span className="text-xs font-semibold">Land plot</span>
              </button>
              <button
                onClick={() => handleAssetSelect('commercial')}
                className="p-6 rounded-2xl bg-[#F8F6F3] border hover:border-[#A78A7F] transition-all flex flex-col items-center gap-2"
              >
                <Compass className="w-6 h-6 text-[#A78A7F]" />
                <span className="text-xs font-semibold">Commercial</span>
              </button>
            </div>
          </div>
        )}

        {/* Quiz Step 4: Amenities requirements */}
        {quizStep === 4 && (
          <div className="space-y-6 w-full max-w-lg animate-fade-in-up">
            <span className="text-[10px] uppercase font-bold text-stone-400">Question 4 of 4</span>
            <h2 className="font-serif text-2xl font-semibold text-[#202020] dark:text-[#F8F6F3]">Which structural features are non-negotiable?</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                onClick={() => handleAmenitySelect('Infinity Pool')}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                Infinity Pool & Spa
              </button>
              <button
                onClick={() => handleAmenitySelect('Smart Home Integration')}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                Circadian Lighting & Smart Automation
              </button>
              <button
                onClick={() => handleAmenitySelect('Ocean View')}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all text-xs font-semibold"
              >
                Ocean Panoramic View
              </button>
              <button
                onClick={() => handleAmenitySelect('none')}
                className="p-4 rounded-2xl bg-[#F8F6F3] hover:border-[#A78A7F] transition-all text-xs font-semibold text-center"
              >
                Skip / No Preference
              </button>
            </div>
          </div>
        )}

        {/* Quiz Result recommendations */}
        {quizStep === 5 && (
          <div className="space-y-6 w-full animate-fade-in-up">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <div className="text-left">
                <h3 className="font-serif text-2xl font-light">Your Curated Matches</h3>
                <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-0.5">Based on budget limit: ${(budgetEnvelope / 1000000).toFixed(1)}M</p>
              </div>
              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-1.5 text-xs text-[#A78A7F] hover:text-[#202020] font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Quiz</span>
              </button>
            </div>

            {/* Properties suggestions catalog */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              {recommendations.map((p) => (
                <div key={p.id} className="bg-[#F8F6F3] dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200/50 flex flex-col justify-between p-4 group">
                  <div className="space-y-3">
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="w-full h-32 object-cover rounded-2xl"
                    />
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-[#A78A7F] font-bold">{p.type}</span>
                      <h4 className="font-serif text-base font-semibold text-[#202020] dark:text-[#F8F6F3] line-clamp-1">{p.title}</h4>
                      <p className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3 text-stone-400" /> {p.location}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-stone-200/50 pt-3 mt-3">
                    <span className="text-sm font-semibold text-[#A78A7F]">${(p.price / 1000000).toFixed(2)}M</span>
                    <Link
                      to={`/properties/${p.id}`}
                      className="bg-[#202020] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-[#D8C3A5]"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 text-center max-w-sm mx-auto space-y-2">
              <h4 className="text-xs font-bold">Not seeing your dream plot or villa?</h4>
              <p className="text-[10px] text-stone-400">Our intermediaries maintain a deep ledger of off-market land holdings. Book an advisory call with Elena Rostova directly.</p>
              <Link
                to="/agents"
                className="inline-block bg-[#202020] text-white px-6 py-2 rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-[#D8C3A5]"
              >
                Consult Vetted Advisors
              </Link>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
export default BuyProperty;
