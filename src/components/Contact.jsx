import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 bg-luxury-slateDark/50 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] bg-luxury-emerald/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block">
            Get In Touch
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white">
            Our <span className="text-gold-gradient">Location</span>
          </h2>
          <p className="font-poppins text-sm text-gray-400 font-light">
            Locate our address or reach out via WhatsApp chat.
          </p>
        </div>

        {/* Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact Card */}
            <div className="glass-dark border border-luxury-gold/15 rounded-3xl p-8 space-y-6">
              
              <div className="flex gap-4">
                <div className="p-3 bg-luxury-gold/5 border border-luxury-gold/25 rounded-2xl">
                  <MapPin className="h-5 w-5 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="font-playfair text-base font-bold text-luxury-white">Address</h4>
                  <p className="font-poppins text-xs text-gray-400 mt-1 leading-relaxed">
                    Beside NTR Statue, Akkayyapalem Main Rd, Akkayyapalem Junction, Beside Sai Baba Temple, Akkayyapalem, Visakhapatnam, Andhra Pradesh 530016
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-3 bg-luxury-gold/5 border border-luxury-gold/25 rounded-2xl">
                  <Phone className="h-5 w-5 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="font-playfair text-base font-bold text-luxury-white">Direct Contact</h4>
                  <p className="font-poppins text-xs text-gray-400 mt-1">WhatsApp & Call: +91 70750 09272</p>
                </div>
              </div>


              <div className="flex gap-4">
                <div className="p-3 bg-luxury-gold/5 border border-luxury-gold/25 rounded-2xl">
                  <Clock className="h-5 w-5 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="font-playfair text-base font-bold text-luxury-white">Operating Hours</h4>
                  <p className="font-poppins text-xs text-gray-400 mt-1">Every Day: 6:00 AM - 11:00 AM</p>
                </div>
              </div>

            </div>

            {/* Concierge Redirect Widget */}
            <button
              onClick={() => window.open('https://wa.me/917075009272', '_blank')}
              className="w-full flex items-center justify-between p-5 rounded-2xl glass-gold border border-luxury-gold/30 hover:border-luxury-gold transition-all duration-300 group"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-luxury-gold animate-bounce" />
                <div className="text-left">
                  <div className="font-playfair text-sm font-bold text-white">Interactive WhatsApp Chat</div>
                  <div className="font-poppins text-[10px] text-luxury-gold">Available 24/7 for Table & Order Help</div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-luxury-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

          </div>

          {/* Map Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-luxury-gold/20 shadow-2xl h-[420px] relative glow-gold bg-luxury-matteBlack">
              {/* Real Interactive Google Maps Iframe styled to dark theme */}
              <iframe
                title="Healthy Hub Location Map"
                src="https://maps.google.com/maps?q=D.No.%2045-40-32,%20Shree%20Rama%20Residency,%20Akkayyapalem%20Main%20Rd,%20Akkayyapalem%20Junction,%20Beside%20Sai%20Baba%20Temple,%20Akkayyapalem,%20Visakhapatnam,%20Andhra%20Pradesh%20530016&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2) opacity(0.7)' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
              
              {/* Interactive Address Card overlay */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto z-10 max-w-sm">
                <div className="glass-dark border border-luxury-gold/25 p-5 rounded-2xl shadow-xl text-left">
                  <h4 className="font-playfair text-sm font-bold text-luxury-white">Address</h4>
                  <p className="font-poppins text-[10px] text-gray-400 mt-1.5 leading-relaxed">
                    Beside NTR Statue, Akkayyapalem Junction, Beside Sai Baba Temple, Visakhapatnam, Andhra Pradesh 530016
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=D.No.%2045-40-32%2C%20Shree%20Rama%20Residency%2C%20Akkayyapalem%20Main%20Rd%2C%20Akkayyapalem%20Junction%2C%20Beside%20Sai%20Baba%20Temple%2C%20Akkayyapalem%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530016"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-luxury-gold uppercase tracking-wider hover:text-white"
                  >
                    Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* FIXED FLOATING WHATSAPP WIDGET (BOTTOM-RIGHT) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        {/* Sticky Trigger Circle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.open('https://wa.me/917075009272', '_blank')}
          className="h-14 w-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-2xl border border-luxury-gold/40 hover:brightness-105 transition-all text-luxury-matteBlack animate-float-medium"
        >
          <MessageSquare className="h-6 w-6" />
        </motion.button>
      </div>
    </section>
  );
}
