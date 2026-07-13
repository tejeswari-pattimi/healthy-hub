import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Victoria Vance',
      role: 'Wellness Columnist',
      text: 'Healthy Hub redefined my expectations of organic food. The Wellness Buddha Bowl was a symphony of fresh, vibrant flavors, and the 3D visual presentation of the plate matches the michelin-star flavor profile. Absolute masterclass.',
      rating: 5,
      avatar: 'V'
    },
    {
      id: 2,
      name: 'Chef Marcus Sterling',
      role: 'Michelin Restaurant Critic',
      text: 'The absolute precision of spices and temperatures here is stunning. To see millets like Ragi and Bajra elevated into luxury drinks and malts is groundbreaking. The glassmorphism design of the space and service is state of the art.',
      rating: 5,
      avatar: 'M'
    },
    {
      id: 3,
      name: 'Dr. Evelyn Hayes',
      role: 'Functional Medicine Specialist',
      text: 'As someone who counsels patients on metabolic health, finding a dining spot that lists exact bio-benefits and uses cold-pressed olive oils is rare. Healthy Hub is a sanctuary for both gourmet tastebuds and healthy cells.',
      rating: 5,
      avatar: 'E'
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const currentReview = reviews[activeIndex];

  return (
    <section id="reviews" className="py-16 md:py-20 bg-luxury-slateDark/35 relative overflow-hidden">
      {/* Background soft glowing blur */}
      <div className="absolute top-1/2 right-10 h-[300px] w-[300px] bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Quote Icon */}
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/25 rounded-full">
            <Quote className="h-8 w-8 text-luxury-gold" />
          </div>
        </div>

        {/* Carousel Frame */}
        <div className="relative min-h-[250px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="text-center space-y-6"
            >
              <p className="font-playfair text-xl md:text-2xl font-medium text-luxury-white leading-relaxed italic max-w-3xl mx-auto font-light">
                "{currentReview.text}"
              </p>

              {/* Star Ratings */}
              <div className="flex items-center justify-center gap-1">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-luxury-gold fill-luxury-gold" />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={handlePrev}
            className="p-3 border border-luxury-gold/30 rounded-full text-luxury-gold hover:bg-luxury-gold hover:text-luxury-matteBlack transition-all duration-300"
            aria-label="Previous Review"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          
          <span className="font-poppins text-xs font-semibold tracking-widest text-luxury-gold uppercase">
            {activeIndex + 1} / {reviews.length}
          </span>

          <button
            onClick={handleNext}
            className="p-3 border border-luxury-gold/30 rounded-full text-luxury-gold hover:bg-luxury-gold hover:text-luxury-matteBlack transition-all duration-300"
            aria-label="Next Review"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
