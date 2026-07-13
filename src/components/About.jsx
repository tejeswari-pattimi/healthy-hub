import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Heart, CheckCircle2 } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <Leaf className="h-6 w-6 text-luxury-gold" />,
      title: 'Authentic Spices',
      desc: 'Hand-pounded Guntur chilies, fresh curry leaves, and organic spices sourced directly from local farmers.'
    },
    {
      icon: <Award className="h-6 w-6 text-luxury-gold" />,
      title: 'Millet Heritage',
      desc: 'Reviving regional grains like Sajja, Korra, and Ragi, handcrafted into delicious modern diet-friendly meals.'
    },
    {
      icon: <Heart className="h-6 w-6 text-luxury-gold" />,
      title: 'Healthy Balance',
      desc: 'Dishes curated using traditional cold-pressed peanut and sesame oils, pure cow ghee, and zero refined sugar.'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-20 bg-luxury-slateDark/50 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[350px] w-[350px] bg-luxury-emerald/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-luxury-gold/20 glow-gold aspect-[4/5] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=600&auto=format&fit=crop&q=80"
                alt="Gourmet Andhra Meal served on banana leaf"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-matteBlack via-transparent to-transparent opacity-80" />
              
              {/* Overlay Glass Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl glass-dark border border-luxury-gold/25 backdrop-blur-md">
                <div className="text-luxury-gold font-poppins text-xs font-bold uppercase tracking-widest mb-1">
                  Our Culinary Goal
                </div>
                <div className="font-playfair text-lg font-bold text-luxury-white leading-snug">
                  "Authentic Andhra flavors reimagined for modern, healthy living."
                </div>
              </div>
            </div>

            {/* Decorative Gold Frame Offset */}
            <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 w-full h-full border-2 border-luxury-gold/20 rounded-2xl max-w-md mx-auto pointer-events-none" style={{ left: '50%', transform: 'translateX(-45%)' }} />
          </div>

          {/* Right Text / Story Block */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <div className="space-y-4">
              <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block">
                The Healthy Hub Creed
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white leading-tight">
                Where Wellness Meets <span className="text-gold-gradient">Andhra Heritage</span>
              </h2>
              <p className="font-poppins text-sm text-gray-400 leading-relaxed font-light">
                At Healthy Hub, we combine the rich culinary heritage of Andhra Pradesh with modern wellness science. We serve nutrient-dense regional classics, keeping the authentic spices and flavors you love.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl glass-dark border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all duration-300 flex flex-col space-y-3"
                >
                  <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/20 rounded-lg w-fit">
                    {card.icon}
                  </div>
                  <h3 className="font-playfair text-base font-bold text-luxury-white">{card.title}</h3>
                  <p className="font-poppins text-xs text-gray-400 leading-relaxed font-light">{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Bullet Pledges */}
            <div className="space-y-3 pt-4 border-t border-luxury-gold/10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-luxury-gold flex-shrink-0" />
                <span className="font-poppins text-xs text-gray-300 font-medium">Sustainably harvested traditional Andhra millets (Ragi, Sajja, Korra, and Jonnalu)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-luxury-gold flex-shrink-0" />
                <span className="font-poppins text-xs text-gray-300 font-medium">Cold-pressed regional peanut oil, sesame (nuvvulu) oil, and pure cow ghee</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-luxury-gold flex-shrink-0" />
                <span className="font-poppins text-xs text-gray-300 font-medium">Rich in natural dietary fibers, iron, and gut-friendly probiotics</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
