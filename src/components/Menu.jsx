import React, { useState, useMemo } from 'react';
import { menuCategories, menuData } from '../data/menuData';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, Flame, Star, Search, SlidersHorizontal, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Menu() {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('starters');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default', 'price-low-high', 'price-high-low', 'calories', 'rating'
  const [activeIngredientInfo, setActiveIngredientInfo] = useState(null);

  // Filtered and Sorted Menu Items
  const filteredAndSortedItems = useMemo(() => {
    const items = menuData[selectedCategory] || [];
    
    // Filter
    let result = items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    // Sort
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'calories') {
      result.sort((a, b) => a.calories - b.calories);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="menu" className="py-24 bg-luxury-slateDark/35 relative overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-luxury-emerald/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block">
            Nourishing Gastronomy
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white">
            Curated Wellness <span className="text-gold-gradient">Menu</span>
          </h2>
          <p className="font-poppins text-sm text-gray-400 font-light">
            Each recipe balances cellular nourishment with exquisite taste. Filter by category, customize sorting, and order healthy gourmet creations.
          </p>
        </div>

        {/* Search, Category, Sorting Row */}
        <div className="space-y-6 mb-12">
          
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-luxury-gold" />
              <input
                type="text"
                placeholder="Search dish or ingredients (e.g. Avocado, Spinach)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-luxury-matteBlack/60 border border-luxury-gold/20 rounded-full pl-12 pr-6 py-3.5 text-sm text-luxury-white placeholder-gray-500 focus:outline-none focus:border-luxury-gold backdrop-blur-md font-poppins"
              />
            </div>

            {/* Sorting Select */}
            <div className="md:col-span-6 flex items-center justify-end gap-3 w-full">
              <SlidersHorizontal className="h-4 w-4 text-luxury-gold hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-64 bg-luxury-matteBlack/60 border border-luxury-gold/20 rounded-full px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-luxury-gold focus:outline-none focus:border-luxury-gold backdrop-blur-md cursor-pointer"
              >
                <option value="default">Default Sort</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="calories">Calories: Low to High</option>
                <option value="rating">Rating: High to Low</option>
              </select>
            </div>

          </div>

          {/* Category Tabs Pill Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setSearchQuery('');
                }}
                className={`px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === cat.key
                    ? 'bg-luxury-gold text-luxury-matteBlack shadow-lg font-bold scale-105'
                    : 'bg-luxury-emerald/10 border border-luxury-gold/10 text-luxury-white hover:text-luxury-gold hover:border-luxury-gold/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSortedItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col justify-between rounded-2xl glass-dark border border-luxury-gold/15 p-4 hover:border-luxury-gold/40 transition-all duration-500 hover:shadow-2xl overflow-hidden hover:-translate-y-1.5"
              >
                {/* Background soft glow accent */}
                <div className="absolute top-0 right-0 h-24 w-24 bg-luxury-emerald/5 rounded-full blur-[40px] group-hover:bg-luxury-gold/5 transition-all duration-500 pointer-events-none" />

                {/* Card Top: Dish Visual with Overlays */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-4 border border-luxury-gold/10 bg-luxury-emerald/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Caloric / Fuel Tag */}
                  <div className="absolute top-3 left-3 bg-luxury-matteBlack/90 border border-luxury-gold/25 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg text-[10px] font-semibold">
                    <Flame className="h-3 w-3 text-red-500 fill-red-500" />
                    <span>{item.calories} Cal</span>
                  </div>

                  {/* Wishlist Icon */}
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-3 right-3 p-2 bg-luxury-matteBlack/90 border border-luxury-gold/25 rounded-full hover:bg-luxury-gold hover:text-luxury-matteBlack transition-all duration-300 shadow-lg"
                    aria-label="Add to Wishlist"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        isInWishlist(item.id)
                          ? 'text-red-500 fill-red-500'
                          : 'text-luxury-gold hover:text-luxury-matteBlack'
                      }`}
                    />
                  </button>

                  {/* Rating Tag */}
                  <div className="absolute bottom-3 left-3 bg-luxury-matteBlack/90 border border-luxury-gold/25 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg text-[10px] font-semibold">
                    <Star className="h-3 w-3 text-luxury-gold fill-luxury-gold" />
                    <span>{item.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Card Mid: Content & Information */}
                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-luxury-white leading-snug group-hover:text-luxury-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-poppins text-xs text-gray-400 leading-normal font-light line-clamp-2 mt-1.5">
                      {item.benefit}
                    </p>
                  </div>

                  {/* Ingredients Drawer/Accordion Trigger */}
                  <div className="relative">
                    <button
                      onClick={() => setActiveIngredientInfo(activeIngredientInfo === item.id ? null : item.id)}
                      className="text-[10px] font-semibold text-luxury-gold uppercase tracking-wider flex items-center gap-1 hover:text-white transition-colors py-1 w-full"
                    >
                      <Info className="h-3 w-3" /> View Ingredients
                    </button>
                    
                    <AnimatePresence>
                      {activeIngredientInfo === item.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-[10px] text-gray-300 bg-luxury-emerald/10 border border-luxury-gold/20 p-2.5 rounded-lg mt-1 space-y-1 font-poppins shadow-inner max-w-xs"
                        >
                          <span className="font-bold text-luxury-gold uppercase block">Fresh Recipe:</span>
                          <span className="leading-relaxed block">{item.ingredients.join(', ')}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Card Bottom: Pricing & Shopping Button */}
                  <div className="flex items-center justify-between pt-2 border-t border-luxury-gold/10 mt-auto">
                    <span className="font-poppins text-base font-bold text-luxury-gold">
                      ${item.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() => addToCart(item)}
                      className="bg-luxury-gold text-luxury-matteBlack hover:bg-white group-hover:bg-gold-gradient p-2.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
                      aria-label="Add to cart"
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredAndSortedItems.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <Search className="h-12 w-12 mx-auto text-luxury-gold/20 mb-4" />
            <h3 className="font-playfair text-xl font-bold text-gray-300">No dishes found</h3>
            <p className="font-poppins text-sm mt-1 max-w-sm mx-auto">
              We couldn't find any dishes matching "{searchQuery}". Try searching for another ingredient or change tabs.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
