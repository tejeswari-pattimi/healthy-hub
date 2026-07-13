import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BowlCanvas from './BowlCanvas';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate mouse position percentages relative to viewport
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[85vh] lg:min-h-[800px] flex items-center justify-center overflow-hidden pt-28 pb-12"
    >
      {/* Cinematic Mouse-Follow Light Gradient */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-300 z-0 opacity-40 dark:opacity-50"
        style={{
          background: `radial-gradient(circle 450px at ${mousePos.x}% ${mousePos.y}%, rgba(212, 175, 55, 0.12) 0%, rgba(2, 44, 34, 0.05) 50%, transparent 100%)`,
        }}
      />

      {/* Floating ambient spots */}
      <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] bg-luxury-emerald/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] bg-luxury-gold/5 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '-3s' }} />

      {/* Hero Grid Container */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        {/* Left Typography Block */}
        <div className="lg:col-span-6 text-center lg:text-left flex flex-col space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center lg:justify-start gap-2 text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest bg-luxury-gold/5 border border-luxury-gold/20 px-4 py-2 rounded-full self-center lg:self-start"
          >
            <Sparkles className="h-4 w-4 animate-spin-slow" />
            Michelin Star Wellness Cuisine
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-playfair text-5xl md:text-6xl lg:text-7xl font-black text-luxury-white leading-tight tracking-tight"
          >
            Eat Healthy.<br />
            <span className="text-gold-gradient">Live Beautifully.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-poppins text-base md:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            Luxury wellness cuisine crafted from nature's finest ingredients. Discover nutrition elevated to high art, where every plate supports vitality and beautiful living.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href="#everyday-diet"
              className="w-full sm:w-auto px-8 py-4 bg-gold-gradient text-luxury-matteBlack font-semibold text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all duration-300 rounded-full flex items-center justify-center gap-2 glow-gold shadow-lg"
            >
              Explore Everyday Diet
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Micro Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-luxury-gold/10 max-w-md mx-auto lg:mx-0 text-center lg:text-left"
          >
            <div>
              <div className="font-playfair text-2xl font-bold text-luxury-gold">100%</div>
              <div className="font-poppins text-[10px] uppercase tracking-wider text-gray-400">Organic Grains</div>
            </div>
            <div>
              <div className="font-playfair text-2xl font-bold text-luxury-gold">Zero</div>
              <div className="font-poppins text-[10px] uppercase tracking-wider text-gray-400">Refined Sugar</div>
            </div>
            <div>
              <div className="font-playfair text-2xl font-bold text-luxury-gold">Low</div>
              <div className="font-poppins text-[10px] uppercase tracking-wider text-gray-400">Calorie Luxury</div>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Bowl Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="lg:col-span-6 h-[450px] lg:h-[600px] relative"
        >
          <BowlCanvas />
        </motion.div>
      </div>

      {/* Floating leaves/ingredients background visual accents */}
      <div className="absolute top-20 right-[10%] opacity-15 pointer-events-none animate-float-slow hidden md:block">
        <span className="text-4xl">🍃</span>
      </div>
      <div className="absolute bottom-20 left-[5%] opacity-10 pointer-events-none animate-float-medium hidden md:block" style={{ animationDelay: '-2s' }}>
        <span className="text-5xl">🥑</span>
      </div>
      <div className="absolute top-1/2 left-[45%] opacity-10 pointer-events-none animate-float-fast hidden md:block" style={{ animationDelay: '-1s' }}>
        <span className="text-3xl">🍋</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10 opacity-70 hover:opacity-100 transition-opacity">
        <span className="font-poppins text-[10px] uppercase tracking-widest text-luxury-gold">Scroll Down</span>
        <div className="h-10 w-6 border-2 border-luxury-gold/55 rounded-full flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="h-2 w-1.5 bg-luxury-gold rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
