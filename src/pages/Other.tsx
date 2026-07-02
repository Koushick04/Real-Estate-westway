import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { db } from '../data/mockDb';
import { 
  DollarSign, FileText, HelpCircle, Image as ImageIcon, Briefcase, 
  MapPin, Clock, ArrowRight, ShieldAlert, CheckCircle, Percent, Compass 
} from 'lucide-react';

interface OtherProps {
  page: 'loans' | 'legal' | 'faq' | 'gallery' | 'careers' | 'contact' | 'privacy' | 'terms' | '404';
}

export const Other: React.FC<OtherProps> = ({ page }) => {
  const { addNotification } = useApp();

  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  // Career Form state
  const [careerName, setCareerName] = useState('');
  const [careerRole, setCareerRole] = useState('Advisor');
  const [careerSubmitted, setCareerSubmitted] = useState(false);

  // Legal Contract state
  const [contractBuyer, setContractBuyer] = useState('');
  const [contractSeller, setContractSeller] = useState('');
  const [contractAmount, setContractAmount] = useState('');
  const [contractGenerated, setContractGenerated] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    db.addInquiry({
      name: contactName,
      email: contactEmail,
      message: contactMsg
    });

    addNotification("Inquiry sent. A West Way advisor will reply shortly.", "success");
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const handleCareerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerName) return;
    setCareerSubmitted(true);
    addNotification("Application submitted successfully.", "success");
  };

  const handleContractSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contractBuyer || !contractSeller || !contractAmount) return;
    setContractGenerated(true);
    addNotification("Intermediary escrow contract drafted successfully.", "success");
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12">
      
      {/* -------------------------------------------------------------
          LOANS ASSISTANCE PAGE
          ------------------------------------------------------------- */}
      {page === 'loans' && (
        <div className="space-y-12">
          <div className="max-w-2xl mb-8 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Lending Intermediary</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Loan & Finance Assistance</h1>
            <p className="text-xs text-stone-500 font-light">
              West Way connects you with institutional Scandinavian and US banks offering competitive mortgage yields.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Rates table */}
            <div className="lg:col-span-2 bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 shadow-sm space-y-6">
              <h3 className="font-serif text-lg font-semibold flex items-center gap-1.5"><Percent className="w-5 h-5 text-[#A78A7F]" /> Bank Rate Index</h3>
              
              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b text-stone-400 font-bold uppercase tracking-wider">
                      <th className="pb-3">Institution</th>
                      <th className="pb-3">Fixed 15-Yr</th>
                      <th className="pb-3">Fixed 30-Yr</th>
                      <th className="pb-3">Max LTV</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-stone-600 dark:text-stone-300">
                    <tr>
                      <td className="py-4 font-bold text-[#202020] dark:text-[#F8F6F3]">Nordic Capital Bank</td>
                      <td className="py-4">3.85%</td>
                      <td className="py-4">4.15%</td>
                      <td className="py-4">80% LTV</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-[#202020] dark:text-[#F8F6F3]">Svenska Invest Group</td>
                      <td className="py-4">3.90%</td>
                      <td className="py-4">4.20%</td>
                      <td className="py-4">85% LTV</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-[#202020] dark:text-[#F8F6F3]">West Coast Trust</td>
                      <td className="py-4">4.10%</td>
                      <td className="py-4">4.45%</td>
                      <td className="py-4">80% LTV</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Vetting Checklist */}
            <div className="bg-[#202020] text-white p-8 rounded-3xl space-y-4">
              <h3 className="font-serif text-lg text-[#D8C3A5]">Documents Required</h3>
              <ul className="space-y-3 text-xs text-stone-300 font-light">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D8C3A5]" /> Pre-approval credit letter</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D8C3A5]" /> Tax declarations (past 2 years)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D8C3A5]" /> Vetted land appraisal survey</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D8C3A5]" /> Signed buyer-seller escrow statement</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          LEGAL SERVICES PAGE
          ------------------------------------------------------------- */}
      {page === 'legal' && (
        <div className="space-y-12">
          <div className="max-w-2xl mb-8 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Secure Agreements</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Legal & Escrow Services</h1>
            <p className="text-xs text-stone-500 font-light">
              Escrow drafting made simple. Build verified intermediary security agreements in our template engine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Builder */}
            <div className="lg:col-span-6 bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50 space-y-4">
              <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3]">Escrow Contract Builder</h3>
              <form onSubmit={handleContractSubmit} className="space-y-3.5 text-xs text-[#202020]">
                <div>
                  <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Seller Full Name</label>
                  <input
                    type="text"
                    required
                    value={contractSeller}
                    onChange={(e) => setContractSeller(e.target.value)}
                    placeholder="e.g. Julian Sterling"
                    className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Buyer Full Name</label>
                  <input
                    type="text"
                    required
                    value={contractBuyer}
                    onChange={(e) => setContractBuyer(e.target.value)}
                    placeholder="e.g. Charlotte Sterling"
                    className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Transaction value ($)</label>
                  <input
                    type="number"
                    required
                    value={contractAmount}
                    onChange={(e) => setContractAmount(e.target.value)}
                    placeholder="Price in USD"
                    className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#202020] text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-[#A78A7F] transition-all"
                >
                  Draft Contract Template
                </button>
              </form>
            </div>

            {/* Generated Contract Mock Output */}
            <div className="lg:col-span-6">
              {contractGenerated ? (
                <div className="bg-[#FAF9F5] border border-[#D8C3A5] p-8 rounded-3xl shadow-lg space-y-6 animate-fade-in-up font-serif">
                  <div className="text-center border-b pb-4">
                    <h3 className="text-lg font-bold uppercase tracking-widest text-[#202020]">West Way Intermediary Agreement</h3>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest">Escrow Draft ID: WSR-{(Math.random()*1000).toFixed(0)}</p>
                  </div>
                  
                  <div className="text-xs text-stone-700 space-y-3 leading-relaxed">
                    <p>This document verifies that <strong>{contractSeller}</strong> (the "Seller") and <strong>{contractBuyer}</strong> (the "Buyer") agree to deposit the sum of <strong>${Number(contractAmount).toLocaleString()}</strong> in a neutral escrow account managed by West Way Realty third-party attorneys.</p>
                    <p>The transfer of deeds is subject to absolute environmental and zoning approval checks completed by Site Vetting engineers.</p>
                  </div>

                  <div className="flex justify-between text-[10px] text-stone-400 font-sans border-t pt-4">
                    <span>Approved by West Way</span>
                    <span>Date: {new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-stone-200 rounded-[32px] p-12 text-center text-stone-400">
                  <Compass className="w-8 h-8 text-stone-300 mx-auto mb-2 animate-float" />
                  <p className="text-xs">Fill out the Escrow Form to generate your security agreement template.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          FAQ ACCORDIONS
          ------------------------------------------------------------- */}
      {page === 'faq' && (
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Inquiry Helpdesk</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Frequently Asked Questions</h1>
            <p className="text-xs text-stone-500 font-light">
              Clear answers regarding our business model, vetting checklist, and fees.
            </p>
          </div>

          <div className="space-y-4">
            <details className="group bg-white dark:bg-[#1E1E1E] p-6 rounded-2xl border border-stone-200/50 shadow-sm cursor-pointer">
              <summary className="list-none flex items-center justify-between text-sm font-semibold text-[#202020] dark:text-[#F8F6F3]">
                <span>Are you a real estate agency?</span>
                <span className="transition-transform group-open:rotate-185 text-[#A78A7F]">+</span>
              </summary>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed mt-3 pt-3 border-t">
                No, we do not directly sell property or charge standard dealer markups. West Way Realty operates as a premium intermediary portal connecting land sellers, builders, and property owners directly with serious buyers.
              </p>
            </details>

            <details className="group bg-white dark:bg-[#1E1E1E] p-6 rounded-2xl border border-stone-200/50 shadow-sm cursor-pointer">
              <summary className="list-none flex items-center justify-between text-sm font-semibold text-[#202020] dark:text-[#F8F6F3]">
                <span>How do you build trust between parties?</span>
                <summary className="hidden" />
                <span className="transition-transform group-open:rotate-185 text-[#A78A7F]">+</span>
              </summary>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed mt-3 pt-3 border-t">
                Every listing submitted on our Sell page undergoes deed verification, structural zoning checks, and geodetic soil soundings. Vetted reports are published openly to pre-approved buyers before legal escrow contract drafting.
              </p>
            </details>

            <details className="group bg-white dark:bg-[#1E1E1E] p-6 rounded-2xl border border-stone-200/50 shadow-sm cursor-pointer">
              <summary className="list-none flex items-center justify-between text-sm font-semibold text-[#202020] dark:text-[#F8F6F3]">
                <span>How much does it cost to list a property?</span>
                <span className="transition-transform group-open:rotate-185 text-[#A78A7F]">+</span>
              </summary>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed mt-3 pt-3 border-t">
                Listing is completely free for individual sellers and land owners. Corporate developers and builders pay a small onboarding fee for advanced off-market matching services and portfolio listing tools.
              </p>
            </details>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          GALLERY PAGE
          ------------------------------------------------------------- */}
      {page === 'gallery' && (
        <div className="space-y-12">
          <div className="max-w-2xl mb-8 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Visual Portfolios</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Architectural Gallery</h1>
            <p className="text-xs text-stone-500 font-light">
              High-resolution photo briefings of Scandinavian designs, minimalism, and brutalist estates.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <div className="break-inside-avoid rounded-3xl overflow-hidden border">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" alt="" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid rounded-3xl overflow-hidden border">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80" alt="" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid rounded-3xl overflow-hidden border">
              <img src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80" alt="" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid rounded-3xl overflow-hidden border">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80" alt="" className="w-full object-cover" />
            </div>
            <div className="break-inside-avoid rounded-3xl overflow-hidden border">
              <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80" alt="" className="w-full object-cover" />
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          CAREERS PAGE
          ------------------------------------------------------------- */}
      {page === 'careers' && (
        <div className="space-y-12">
          <div className="max-w-2xl mb-8 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Join the Studio</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Career Opportunities</h1>
            <p className="text-xs text-stone-500 font-light">
              We seek visionary liaisons, designers, and site vetting engineers committed to architectural excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Open positions list */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 flex justify-between items-center gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#A78A7F] font-bold">Stockholm office</span>
                  <h4 className="font-serif text-base font-semibold">Senior Land Vetting Engineer</h4>
                  <p className="text-[10px] text-stone-400 mt-0.5">Full-time • Civil / Geological Engineering</p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#A78A7F]" />
              </div>

              <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 flex justify-between items-center gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#A78A7F] font-bold">Los Angeles office</span>
                  <h4 className="font-serif text-base font-semibold">Luxury Partner Liaison</h4>
                  <p className="text-[10px] text-stone-400 mt-0.5">Full-time • Developer Portfolio Management</p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#A78A7F]" />
              </div>
            </div>

            {/* Application form */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50">
              {careerSubmitted ? (
                <div className="text-center p-6 space-y-3">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-lg font-semibold">Application Received</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">Thank you, {careerName}. Our human capital liaisons will review your dossier.</p>
                </div>
              ) : (
                <form onSubmit={handleCareerSubmit} className="space-y-4 text-xs text-[#202020]">
                  <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3]">Submit Candidacy</h3>
                  <div>
                    <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={careerName}
                      onChange={(e) => setCareerName(e.target.value)}
                      className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Role Interest</label>
                    <select
                      value={careerRole}
                      onChange={(e) => setCareerRole(e.target.value)}
                      className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                    >
                      <option value="Engineer">Zoning Vetting Engineer</option>
                      <option value="Liaison">Developer Liaison</option>
                      <option value="Advisor">Boutique Advisor</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#202020] text-white text-xs font-semibold uppercase tracking-wider rounded-xl"
                  >
                    Apply Now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          CONTACT PAGE
          ------------------------------------------------------------- */}
      {page === 'contact' && (
        <div className="space-y-12">
          <div className="max-w-2xl mb-8 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Office Locations</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Contact Our Desk</h1>
            <p className="text-xs text-stone-500 font-light">
              Connect with our advisory desks in Sweden and California.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Address Cards */}
            <div className="lg:col-span-5 space-y-6 text-xs text-stone-600 dark:text-stone-300">
              <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 space-y-3">
                <h4 className="font-serif text-base font-bold text-[#202020] dark:text-[#F8F6F3] flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#A78A7F]" /> Stockholm Headquarters</h4>
                <p className="font-light">Östermalmsgatan 24, 114 26 Stockholm, Sweden</p>
                <p className="font-light flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-stone-400" /> Mon - Fri: 09:00 - 18:00</p>
              </div>

              <div className="bg-white dark:bg-[#1E1E1E] p-6 rounded-3xl border border-stone-200/50 space-y-3">
                <h4 className="font-serif text-base font-bold text-[#202020] dark:text-[#F8F6F3] flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#A78A7F]" /> Los Angeles Desk</h4>
                <p className="font-light">8400 Wilshire Blvd, Beverly Hills, CA 90211, USA</p>
                <p className="font-light flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-stone-400" /> Mon - Fri: 08:30 - 17:30</p>
              </div>
            </div>

            {/* Message Inquiry Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl border border-stone-200/50">
              <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3] mb-4">Send Message</h3>
              
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs text-[#202020]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-500 uppercase tracking-wider mb-1">Message Description</label>
                  <textarea
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Describe your plot targets or list options focus..."
                    className="w-full bg-[#F8F6F3] border px-3 py-2 text-xs rounded-xl focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#202020] text-white px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#A78A7F] transition-all"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
          PRIVACY POLICY / TERMS OF SERVICE PAGES
          ------------------------------------------------------------- */}
      {(page === 'privacy' || page === 'terms') && (
        <div className="max-w-3xl mx-auto space-y-6 leading-relaxed font-light text-stone-500 text-sm">
          <h1 className="font-serif text-3xl md:text-5xl text-[#202020] font-light">{page === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h1>
          <p className="text-xs text-stone-400">Effective Date: July 1, 2026</p>
          <p>At West Way Realty, we take the confidentiality of luxury asset transactions seriously. We do not sell user registration records or contact credentials to secondary mortgage agencies. All details posted on the Sell Property page are encrypted and held in compliance with Sweden registry requirements and GDPR directives.</p>
          <p>By listing or browsing acreage or villas on our intermediary platform, you agree to submit legally verified deeds and hold neutral bank escrow clauses where available. West Way Realty acts only as a trust broker and is not liable for structural geological settlements.</p>
        </div>
      )}

      {/* -------------------------------------------------------------
          404 LUXURY PAGE
          ------------------------------------------------------------- */}
      {page === '404' && (
        <div className="text-center py-20 max-w-md mx-auto space-y-4">
          <ShieldAlert className="w-12 h-12 text-[#A78A7F] mx-auto animate-float" />
          <h1 className="font-serif text-3xl font-light">Structure Not Found</h1>
          <p className="text-xs text-stone-500 leading-relaxed">The architectural file or luxury property record you are attempting to view does not exist in our registry ledger.</p>
          <Link
            to="/"
            className="inline-block bg-[#202020] text-white px-6 py-2.5 rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-[#D8C3A5]"
          >
            Return to Sanctuary
          </Link>
        </div>
      )}

    </div>
  );
};
export default Other;
