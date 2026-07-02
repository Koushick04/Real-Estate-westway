import React from 'react';
import { Compass, BookOpen, Heart, Award, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const milestones = [
    { year: "2015", title: "Establishment", desc: "Founded in Stockholm, Sweden as a digital real estate consulting desk focusing on modern design architectures." },
    { year: "2018", title: "Intermediary Expansion", desc: "Pivoted from traditional brokerage to an independent intermediary platform to guarantee transparency and eliminate dealer margins." },
    { year: "2021", title: "Coastal & Plot Portal Launch", desc: "Launched specialized zoning verification schemas, allowing land builders to buy and list development acreage instantly." },
    { year: "2026", title: "West Way AI Integration", desc: "Deployed local automated yield calculators and smart-matching recommendation search for global buyers." }
  ];

  return (
    <div className="pt-28 pb-20">
      {/* 1. Header Hero section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">The West Way Philosophy</span>
          <h1 className="font-serif text-4xl md:text-7xl text-[#202020] dark:text-[#F8F6F3] font-light leading-tight">
            We connect property owners with the <span className="italic text-[#A78A7F]">right buyers</span>.
          </h1>
          <p className="text-sm md:text-base text-stone-500 dark:text-stone-400 font-light leading-relaxed max-w-xl">
            West Way Realty is not a direct estate broker. We act as an independent digital advisor, offering an premium portal where land sellers, home builders, and buyers consult in absolute transparency.
          </p>
        </div>
      </section>

      {/* 2. Editorial Gallery Split */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <div className="relative rounded-[32px] overflow-hidden min-h-[350px]">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
            alt="Aesop store luxury minimalism"
            className="w-full h-full object-cover brightness-[0.95]"
          />
        </div>
        <div className="bg-white dark:bg-[#1E1E1E] p-10 rounded-[32px] border border-stone-200/50 dark:border-stone-800/80 flex flex-col justify-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl text-[#202020] dark:text-[#F8F6F3] font-light leading-snug">
            "A house should be an organic extension of its environment, drawing calm from materials."
          </h2>
          <div className="border-t border-stone-100 dark:border-stone-800 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A78A7F]">Elena Rostova</p>
            <p className="text-[10px] text-stone-400">Senior Partner, West Way Advisory</p>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-20 bg-stone-100 dark:bg-stone-900/50 my-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-lg mx-auto mb-16 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Our Pillars</h3>
            <h2 className="font-serif text-3xl md:text-4xl text-[#202020] dark:text-[#F8F6F3] font-light">Mission, Vision & Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl space-y-4 shadow-sm">
              <div className="text-[#A78A7F]"><Compass className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl text-[#202020] dark:text-[#F8F6F3] font-semibold">Architectural Integrity</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                We hand-pick listings matching Scandinavian minimalism and design excellence. Every concrete panel and window framing has a story.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl space-y-4 shadow-sm">
              <div className="text-[#A78A7F]"><BookOpen className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl text-[#202020] dark:text-[#F8F6F3] font-semibold">Absolute Transparency</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                By bypassing conventional broker percentages, we secure direct owner-to-buyer transactions with fully disclosed geo reports.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1E1E1E] p-8 rounded-3xl space-y-4 shadow-sm">
              <div className="text-[#A78A7F]"><Heart className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl text-[#202020] dark:text-[#F8F6F3] font-semibold">Discreet Operations</h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                Our advisors handle institutional developer portfolios and estate transfers with the utmost security, ensuring off-market privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Timeline */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="mb-12">
          <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold mb-2">Our Trajectory</h3>
          <h2 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Interactive Timeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-l-2 md:border-l-0 md:border-t-2 border-[#D8C3A5]/40 pl-6 md:pl-0 pt-0 md:pt-8 relative">
          {milestones.map((m, idx) => (
            <div key={idx} className="space-y-3 relative">
              {/* Dot node */}
              <div className="absolute -left-[31px] md:left-0 top-[2px] md:-top-[39px] w-4 h-4 bg-[#A78A7F] rounded-full border-4 border-[#F8F6F3]"></div>
              
              <span className="font-serif text-xl md:text-2xl text-[#A78A7F]">{m.year}</span>
              <h4 className="font-serif text-base font-semibold text-[#202020] dark:text-[#F8F6F3]">{m.title}</h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Awards & Certifications */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-stone-200/30 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">Industry Recognition</h3>
            <h2 className="font-serif text-3xl text-[#202020] dark:text-[#F8F6F3] font-light">Accreditations</h2>
            <p className="text-xs text-stone-500 font-light">Affirmed for structural engineering vetting standards and digital UI/UX layout design.</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex gap-4 p-6 bg-white dark:bg-stone-900 border border-stone-100 rounded-2xl items-center">
              <Award className="w-10 h-10 text-[#A78A7F]" />
              <div>
                <h4 className="font-serif text-sm font-semibold text-[#202020] dark:text-[#F8F6F3]">Luxury Portal Design 2025</h4>
                <p className="text-[10px] text-stone-400">Awarded for digital aesthetic excellence by ArchDaily.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-white dark:bg-stone-900 border border-stone-100 rounded-2xl items-center">
              <Award className="w-10 h-10 text-[#A78A7F]" />
              <div>
                <h4 className="font-serif text-sm font-semibold text-[#202020] dark:text-[#F8F6F3]">Sweden Green Intermediary</h4>
                <p className="text-[10px] text-stone-400">Certified for structural BREEAM ratings assessment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
