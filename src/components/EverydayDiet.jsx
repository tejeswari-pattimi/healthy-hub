import React, { useState, useMemo } from 'react';
import { everydayDietData } from '../data/everydayDietData';
import { Search, Sparkles, SlidersHorizontal, ArrowUpDown, Flame, BadgeAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EverydayDiet() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [sortBy, setSortBy] = useState('default'); // 'default', 'name-asc', 'name-desc', 'cost-low'

  // Extract unique tags for filtering
  const allTags = useMemo(() => {
    const tagsSet = new Set(['All']);
    everydayDietData.forEach(item => {
      item.tags.forEach(tag => tagsSet.add(tag));
    });
    return Array.from(tagsSet);
  }, []);

  // Filter and Sort items
  const filteredAndSortedItems = useMemo(() => {
    let result = [...everydayDietData];

    // Search filter
    if (searchQuery.trim() !== '') {
      result = result.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.use.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Tag category filter
    if (selectedTag !== 'All') {
      result = result.filter(item => item.tags.includes(selectedTag));
    }

    // Sorting logic
    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'cost-low') {
      // Cost ranks: Very Low = 1, Low = 2, Medium = 3
      const costRank = { 'Very Low': 1, 'Low': 2, 'Medium': 3 };
      result.sort((a, b) => costRank[a.cost] - costRank[b.cost]);
    }

    return result;
  }, [searchQuery, selectedTag, sortBy]);

  return (
    <section id="everyday-diet" className="py-16 md:py-20 bg-luxury-slateDark/50 relative overflow-hidden border-t border-luxury-gold/10">
      {/* Background soft glow elements */}
      <div className="absolute top-1/4 right-1/4 h-[400px] w-[400px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 h-[400px] w-[400px] bg-luxury-emerald/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block">
            Student & Hostel Smart Fuel
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white">
            Everyday <span className="text-gold-gradient">Diet Essentials</span>
          </h2>
          <p className="font-poppins text-sm text-gray-400 font-light">
            An curated archive of 30 affordable, nutrient-dense breakfast and snack items designed to keep you highly energized, full, and active without breaking the bank.
          </p>
        </div>

        {/* Controls Panel */}
        <div className="space-y-6 mb-12 bg-luxury-matteBlack/40 border border-luxury-gold/10 p-6 rounded-2xl backdrop-blur-md">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-7 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-luxury-gold" />
              <input
                type="text"
                placeholder="Search budget foods or health benefits (e.g. fiber, protein, ragi)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-luxury-matteBlack/70 border border-luxury-gold/15 rounded-full pl-12 pr-6 py-3.5 text-sm text-luxury-white placeholder-gray-500 focus:outline-none focus:border-luxury-gold/60 transition-all font-poppins"
              />
            </div>

            {/* Sorting Selector */}
            <div className="md:col-span-5 flex items-center justify-end gap-3 w-full">
              <SlidersHorizontal className="h-4 w-4 text-luxury-gold" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full md:w-60 bg-luxury-matteBlack/70 border border-luxury-gold/15 rounded-full px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-luxury-gold focus:outline-none focus:border-luxury-gold/60 cursor-pointer"
              >
                <option value="default">Default Sorting</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
                <option value="name-desc">Alphabetical (Z-A)</option>
                <option value="cost-low">Budget: Low to High</option>
              </select>
            </div>

          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-luxury-gold/5">
            <span className="text-xs text-gray-500 uppercase tracking-widest mr-2 font-semibold">Filter:</span>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedTag === tag
                    ? 'bg-luxury-gold text-luxury-matteBlack font-bold shadow-md scale-105'
                    : 'bg-luxury-emerald/5 border border-luxury-gold/5 text-gray-400 hover:text-luxury-gold hover:border-luxury-gold/20'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Card Grid (Horizontal layouts - Image beside text, use below name) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSortedItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
                className="group relative flex items-start gap-4 p-4 rounded-2xl glass-dark border border-luxury-gold/15 hover:border-luxury-gold/40 hover:-translate-y-1 hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                {/* Visual Accent Glow */}
                <div className="absolute top-0 right-0 h-16 w-16 bg-luxury-gold/5 rounded-full blur-[20px] group-hover:bg-luxury-gold/10 transition-all duration-500" />
                
                {/* LEFT: Image beside text */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-luxury-gold/20 flex-shrink-0 bg-luxury-emerald/20 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Category overlay label */}
                  <span className="absolute bottom-1 right-1 bg-luxury-matteBlack/90 border border-luxury-gold/20 text-[7px] text-luxury-gold font-bold px-1.5 py-0.5 rounded">
                    {item.cost} Cost
                  </span>
                </div>

                {/* RIGHT: Text content beside image */}
                <div className="flex-1 flex flex-col justify-between min-h-[96px] sm:min-h-[112px]">
                  <div>
                    {/* Item Name */}
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="font-playfair text-base sm:text-lg font-bold text-luxury-white group-hover:text-luxury-gold transition-colors duration-300 leading-tight">
                        {item.name}
                      </h3>
                      <span className="text-[8px] bg-luxury-emerald/30 border border-luxury-emerald text-emerald-400 font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap">
                        {item.category}
                      </span>
                    </div>

                    {/* USE / DESCRIPTION: Down below the name */}
                    <p className="font-poppins text-xs sm:text-sm text-gray-300 font-light mt-2 leading-relaxed italic border-l-2 border-luxury-gold/30 pl-2">
                      {item.use}
                    </p>
                  </div>

                  {/* Micro Tags */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[8px] tracking-wider uppercase bg-luxury-matteBlack/60 border border-luxury-gold/10 text-gray-400 px-2 py-0.5 rounded-full font-poppins">
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredAndSortedItems.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-luxury-matteBlack/20 border border-dashed border-luxury-gold/15 rounded-2xl max-w-md mx-auto space-y-4"
          >
            <BadgeAlert className="h-10 w-10 text-luxury-gold mx-auto stroke-1" />
            <h3 className="font-playfair text-lg font-bold text-luxury-white">No Diet Essentials Found</h3>
            <p className="font-poppins text-xs text-gray-400 max-w-xs mx-auto">
              We couldn't find any items matching "{searchQuery}". Try clearing search or selecting another category.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedTag('All'); }}
              className="px-5 py-2 text-xs font-semibold uppercase bg-luxury-gold text-luxury-matteBlack rounded-full hover:scale-105 transition-transform"
            >
              Reset Filters
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
