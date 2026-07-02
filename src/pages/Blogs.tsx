import React, { useState } from 'react';
import { db, Blog } from '../data/mockDb';
import { BookOpen, Calendar, User, ArrowLeft, Clock, Sparkles } from 'lucide-react';

export const Blogs: React.FC = () => {
  const blogs = db.getBlogs();
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Architecture Trends', 'Developer Insights', 'Market Analysis'];

  const filteredBlogs = selectedCategory === 'All' 
    ? blogs 
    : blogs.filter(b => b.category === selectedCategory);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12">
      {/* Blog Detail View */}
      {selectedBlog ? (
        <article className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
          <button
            onClick={() => setSelectedBlog(null)}
            className="flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-850"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </button>

          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold text-[#A78A7F] tracking-widest">{selectedBlog.category}</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light leading-tight">{selectedBlog.title}</h1>
            <div className="flex items-center gap-4 text-xs text-stone-400">
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> By {selectedBlog.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {selectedBlog.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {selectedBlog.readTime}</span>
            </div>
          </div>

          <div className="h-96 rounded-[32px] overflow-hidden border">
            <img src={selectedBlog.image} alt="" className="w-full h-full object-cover" />
          </div>

          <div className="text-sm text-stone-600 dark:text-stone-300 font-light leading-relaxed whitespace-pre-line space-y-4">
            {selectedBlog.content}
          </div>
        </article>
      ) : (
        /* Blog List Archive */
        <div className="space-y-12">
          {/* Header */}
          <div className="max-w-2xl mb-10 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#A78A7F] font-bold">West Way Journal</span>
            <h1 className="font-serif text-3xl md:text-5xl text-[#202020] dark:text-[#F8F6F3] font-light">Architectural Briefings</h1>
            <p className="text-xs text-stone-500 font-light">
              Investigating raw minimalist structures, building permissions, and premium property investment valuations.
            </p>
          </div>

          {/* Category Selector */}
          <div className="flex flex-wrap gap-2.5 border-b pb-6 border-stone-200">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-4 py-2 rounded-full border transition-all duration-350 font-medium ${
                  selectedCategory === cat
                    ? 'bg-[#202020] text-white border-transparent'
                    : 'bg-[#F8F6F3] text-stone-600 border-stone-200 hover:border-[#D8C3A5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((b) => (
              <div
                key={b.id}
                onClick={() => setSelectedBlog(b)}
                className="bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden border border-stone-200/50 dark:border-stone-800/80 luxury-card-hover cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={b.image}
                    alt={b.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 dark:bg-[#202020]/95 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#A78A7F]">
                    {b.category}
                  </span>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-semibold text-[#202020] dark:text-[#F8F6F3] line-clamp-2 hover:text-[#A78A7F] transition-colors">
                      {b.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-light line-clamp-3">
                      {b.excerpt}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-stone-400 pt-3 border-t border-stone-100">
                    <span>{b.date}</span>
                    <span>{b.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Blogs;
