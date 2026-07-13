import React, { useState } from 'react';
import { chefSpecials } from '../data/menuData';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingBag, Flame, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChefSpecials() {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDish = chefSpecials[activeIndex];

  return (
    <section id="specials" className="py-16 md:py-20 bg-luxury-matteBlack relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1 inline-block">
            Epicurean Creations
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white">
            Signature Chef <span className="text-gold-gradient">Specials</span>
          </h2>
          <p className="font-poppins text-sm text-gray-400 font-light">
            Indulge in our masterfully curated dishes that represent the zenith of healthy luxury dining, crafted daily by our culinary team.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {chefSpecials.map((special, index) => (
            <button
              key={special.id}
              onClick={() => setActiveIndex(index)}
              className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeIndex === index
                  ? 'bg-gold-gradient text-luxury-matteBlack shadow-lg scale-105'
                  : 'bg-luxury-emerald/10 border border-luxury-gold/20 text-luxury-gold hover:bg-luxury-gold/10'
              }`}
            >
              {special.name}
            </button>
          ))}
        </div>

        {/* Highlighted Dish Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDish.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-3xl glass-dark border border-luxury-gold/20 p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-luxury-emerald/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Left Column: Premium Dish Image */}
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative h-[280px] w-[280px] md:h-[380px] md:w-[380px] rounded-full overflow-hidden shadow-2xl border border-luxury-gold/30 glow-gold animate-float-medium">
                <img
                  src={activeDish.image}
                  alt={activeDish.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              
              {/* Float indicators */}
              <div className="absolute top-8 left-4 md:left-8 bg-luxury-matteBlack/90 border border-luxury-gold/30 px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xl animate-float-slow">
                <Flame className="h-4 w-4 text-red-500 fill-red-500" />
                <span className="font-poppins text-xs font-semibold text-luxury-white">
                  {activeDish.calories} Kcal
                </span>
              </div>

              <div className="absolute bottom-8 right-4 md:right-8 bg-luxury-matteBlack/90 border border-luxury-gold/30 px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xl animate-float-fast" style={{ animationDelay: '-1.5s' }}>
                <Star className="h-4 w-4 text-luxury-gold fill-luxury-gold" />
                <span className="font-poppins text-xs font-semibold text-luxury-white">
                  {activeDish.rating} Rating
                </span>
              </div>
            </div>

            {/* Right Column: Culinary storytelling */}
            <div className="lg:col-span-6 flex flex-col space-y-6">
              <div>
                <h3 className="font-playfair text-3xl font-black text-luxury-white mb-2 leading-tight">
                  {activeDish.name}
                </h3>
                <div className="font-poppins text-xl font-bold text-luxury-gold">
                  ${activeDish.price.toFixed(2)}
                </div>
              </div>

              <p className="font-poppins text-sm text-gray-300 leading-relaxed font-light">
                {activeDish.description}
              </p>

              {/* Chef Notes Block */}
              <div className="bg-luxury-gold/5 border border-luxury-gold/25 rounded-2xl p-5 relative">
                <Quote className="absolute top-4 right-4 h-8 w-8 text-luxury-gold/20" />
                <div className="font-playfair text-sm italic text-luxury-gold font-semibold mb-1">
                  Chef's Culinary Note
                </div>
                <p className="font-poppins text-xs text-gray-400 leading-relaxed font-light">
                  {activeDish.chefNotes}
                </p>
              </div>

              {/* Action Rows */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={() => addToCart({ id: activeDish.id, name: activeDish.name, price: activeDish.price, image: activeDish.image, benefit: activeDish.name })}
                  className="flex-1 bg-gold-gradient text-luxury-matteBlack font-semibold text-xs uppercase tracking-widest py-4 px-8 hover:scale-105 active:scale-95 transition-all duration-300 rounded-full flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="h-4 w-4" /> Order Chef Special
                </button>

                <button
                  onClick={() => toggleWishlist({ id: activeDish.id, name: activeDish.name, price: activeDish.price, image: activeDish.image, benefit: activeDish.name })}
                  className="p-3.5 border border-luxury-gold/30 rounded-full hover:bg-luxury-gold/10 transition-colors"
                  aria-label="Wishlist Special"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isInWishlist(activeDish.id)
                        ? 'text-red-500 fill-red-500'
                        : 'text-luxury-gold hover:fill-luxury-gold'
                    }`}
                  />
                </button>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
