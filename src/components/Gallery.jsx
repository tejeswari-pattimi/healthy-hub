import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye } from 'lucide-react';

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      image: '/images/special_buddhabowl.png',
      title: 'Quinoa Buddha Bowl',
      category: 'Salad & Greens'
    },
    {
      id: 2,
      image: '/images/special_tofu.png',
      title: 'Seared Organic Herb Tofu',
      category: 'Entrée & Proteins'
    },
    {
      id: 3,
      image: '/images/special_paneer.png',
      title: 'Himalayan Red Rice Medallion',
      category: 'Grains & Millets'
    },
    {
      id: 4,
      image: '/images/special_tofu.png',
      title: 'Charred Asparagus Pairing',
      category: 'Gourmet Sides'
    },
    {
      id: 5,
      image: '/images/special_buddhabowl.png',
      title: 'Organic Citrus & Greens Mix',
      category: 'Salad & Greens'
    },
    {
      id: 6,
      image: '/images/special_paneer.png',
      title: 'Artisanal Low-Sodium Paneer',
      category: 'Entrée & Proteins'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-luxury-matteBlack relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-0 h-[300px] w-[300px] bg-luxury-emerald/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block">
            Culinary Visuals
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white">
            Gastronomy <span className="text-gold-gradient">Gallery</span>
          </h2>
          <p className="font-poppins text-sm text-gray-400 font-light">
            Feast your eyes on the luxury craftsmanship, organic ingredients, and plating precision of our culinary creations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -5 }}
              onClick={() => setActiveImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-xl border border-luxury-gold/10 aspect-square cursor-pointer bg-luxury-emerald/10"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Black Tint Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6" />

              {/* Hover Details */}
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                <span className="text-[10px] text-luxury-gold font-poppins uppercase tracking-widest font-bold">
                  {item.category}
                </span>
                <h3 className="font-playfair text-xl font-bold text-white leading-tight mt-1">
                  {item.title}
                </h3>
              </div>

              {/* View Action Indicator */}
              <div className="absolute top-6 right-6 p-2 bg-luxury-matteBlack/80 border border-luxury-gold/30 rounded-full scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                <Eye className="h-4 w-4 text-luxury-gold" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 p-2 bg-luxury-matteBlack border border-luxury-gold/30 rounded-full text-luxury-gold hover:text-white transition-colors z-50 shadow-2xl"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Centered Image Card */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-2xl overflow-hidden glass-dark border border-luxury-gold/30 shadow-2xl p-3 flex flex-col md:flex-row gap-6 items-center"
              >
                {/* Large visual */}
                <div className="w-full md:w-2/3 aspect-video rounded-xl overflow-hidden border border-luxury-gold/15 bg-luxury-emerald/15">
                  <img
                    src={activeImage.image}
                    alt={activeImage.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text Context */}
                <div className="w-full md:w-1/3 flex flex-col justify-center space-y-4 px-4 py-2 text-left">
                  <div>
                    <span className="text-[10px] text-luxury-gold font-poppins uppercase tracking-widest font-semibold">
                      {activeImage.category}
                    </span>
                    <h3 className="font-playfair text-2xl font-black text-luxury-white leading-tight mt-1">
                      {activeImage.title}
                    </h3>
                  </div>
                  
                  <p className="font-poppins text-xs text-gray-400 leading-relaxed font-light">
                    Every dish is carefully plated, balancing aesthetic composition with nutritional bioavailability. We use custom plates to reflect the elegance of organic elements.
                  </p>

                  <div className="border-t border-luxury-gold/10 pt-4 flex gap-4 text-xs font-semibold text-luxury-gold uppercase tracking-wider">
                    <span>🌱 100% Organic</span>
                    <span>🍽️ Plated Fresh</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
