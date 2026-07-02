import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { db } from '../data/mockDb';
import { MessageSquare, Send, X, Bot, Sparkles, Building } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  recommendations?: any[];
}

export const AIChatbot: React.FC = () => {
  const { addNotification } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Good day. I am the West Way Digital Advisor. How may I guide your property, land, or commercial search today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    const prompt = input.toLowerCase();
    setInput('');

    // Simulate thinking delay
    setTimeout(() => {
      let botResponse = "I appreciate your inquiry. As an intermediary platform, West Way Realty connects you directly with premium land sellers, property owners, and home builders. Could you specify if you are looking to buy, sell, or rent?";
      let recommendations: any[] = [];

      const properties = db.getProperties();

      if (prompt.includes('villa') || prompt.includes('house') || prompt.includes('home')) {
        const villas = properties.filter((p) => p.type === 'villa' || p.type === 'farm house');
        botResponse = `I found some stunning luxury villas and meadow farm retreats in our directory. Here are the top recommendations:`;
        recommendations = villas.slice(0, 2);
      } else if (prompt.includes('bel air') || prompt.includes('la') || prompt.includes('angeles')) {
        const laProps = properties.filter((p) => p.location.toLowerCase().includes('angeles') || p.location.toLowerCase().includes('bel air'));
        botResponse = `Here are our exclusive listings located in the Bel Air and Greater Los Angeles area:`;
        recommendations = laProps.slice(0, 2);
      } else if (prompt.includes('land') || prompt.includes('plot') || prompt.includes('acre')) {
        const lands = properties.filter((p) => p.type === 'land');
        botResponse = `For development partners and investors, we list prime canyon-view and coastal acreage. Here are our verified land plots:`;
        recommendations = lands.slice(0, 2);
      } else if (prompt.includes('commercial') || prompt.includes('office') || prompt.includes('warehouse')) {
        const comms = properties.filter((p) => p.type === 'commercial' || p.type === 'office' || p.type === 'warehouse');
        botResponse = `Here are our premium commercial listing options, including modern workspaces and industrial creative structures:`;
        recommendations = comms.slice(0, 2);
      } else if (prompt.includes('agent') || prompt.includes('contact') || prompt.includes('team')) {
        botResponse = "We host a hand-picked directory of expert agents speaking English, Swedish, German, and Russian. I recommend consulting Elena Rostova or Julian Sterling for personalized brokerage assistance.";
      } else if (prompt.includes('calculator') || prompt.includes('loan') || prompt.includes('emi') || prompt.includes('roi')) {
        botResponse = "I can certainly assist with financial projections. Please visit our 'Loan Assistance' or 'Investment Opportunities' pages where you will find our custom interactive EMI, ROI, and Rental Yield calculators.";
      } else if (prompt.includes('sell') || prompt.includes('post') || prompt.includes('list')) {
        botResponse = "You can list your land, office, or residential property using our multi-step 'Sell Your Property' form. Our administration team will verify the deed and publish it directly to premium buyers.";
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendations: recommendations.length > 0 ? recommendations : undefined,
      };

      setMessages((prev) => [...prev, botMsg]);
      addNotification("AI Assistant replied", "info");
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-[#F8F6F3] p-4 rounded-full shadow-2xl flex items-center justify-center border border-[#D8C3A5]/40 hover:border-[#D8C3A5] animate-pulse-glow transition-all duration-300 group"
      >
        <MessageSquare className="w-6 h-6 transition-transform group-hover:scale-110" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] group-hover:ml-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap">
          AI Advisor
        </span>
      </button>

      {/* Slide-In Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-full max-w-sm h-[480px] bg-[#F8F6F3] rounded-3xl shadow-2xl border border-[#D8C3A5]/50 overflow-hidden flex flex-col animate-fade-in-up">
          {/* Chat Header */}
          <div className="bg-[#202020] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#D8C3A5] text-[#202020] p-1.5 rounded-full">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-semibold tracking-wide">West Way Advisory AI</h3>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-[10px] text-stone-300">Online & Ready</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-300 hover:text-white p-1 rounded-full hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Conversation Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#202020] text-white rounded-tr-none'
                      : 'bg-white text-stone-800 rounded-tl-none border border-stone-200'
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Dynamic Property Recommendations Inside Chat */}
                  {m.recommendations && (
                    <div className="mt-3 space-y-2 border-t border-stone-100 pt-3">
                      {m.recommendations.map((rec) => (
                        <div key={rec.id} className="flex gap-2.5 bg-stone-50 p-2 rounded-xl border border-stone-100">
                          <img
                            src={rec.images[0]}
                            alt={rec.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[11px] font-semibold text-stone-800 truncate">{rec.title}</h4>
                            <p className="text-[10px] text-stone-500 truncate">{rec.location}</p>
                            <p className="text-[10px] font-bold text-[#A78A7F] mt-0.5">
                              ${(rec.price / 1000000).toFixed(2)}M
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-stone-400 mt-1 px-1">{m.timestamp}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Panel */}
          <form onSubmit={handleSend} className="p-3 border-t border-stone-200 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about properties, loans, ROI..."
              className="flex-1 bg-[#F8F6F3] border border-stone-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#D8C3A5] text-[#202020]"
            />
            <button
              type="submit"
              className="bg-[#202020] hover:bg-[#D8C3A5] hover:text-[#202020] text-white p-2.5 rounded-xl transition-all duration-300"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
export default AIChatbot;
