import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Users, Clock, Leaf, Star, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReservationForm() {
  const { createReservation } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: '2',
    dietary: 'none',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createReservation(formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '19:00',
        guests: '2',
        dietary: 'none',
        notes: ''
      });
    }, 2000);
  };

  return (
    <section id="reservations" className="py-24 bg-luxury-matteBlack relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 h-[350px] w-[350px] bg-luxury-emerald/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Branding Content */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <span className="text-luxury-gold font-poppins text-xs font-semibold uppercase tracking-widest border-b border-luxury-gold/30 pb-1.5 inline-block w-fit">
              Secure Your Plating
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-black text-luxury-white leading-tight">
              Reserve Your <span className="text-gold-gradient">Wellness Table</span>
            </h2>
            <p className="font-poppins text-sm text-gray-400 leading-relaxed font-light">
              Due to our focus on sourcing micro-batches of organic greens, ingredients, and limited artisanal plating, we highly recommend booking in advance. Experience luxury nourishment crafted to order.
            </p>

            {/* Quick Guarantees */}
            <div className="space-y-4 pt-4 border-t border-luxury-gold/10">
              <div className="flex gap-4">
                <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/25 rounded-lg h-fit">
                  <ShieldCheck className="h-5 w-5 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="font-playfair text-base font-bold text-luxury-white">Instant Confirmation</h4>
                  <p className="font-poppins text-xs text-gray-400">Receive confirmation text updates immediately upon booking.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-2.5 bg-luxury-gold/5 border border-luxury-gold/25 rounded-lg h-fit">
                  <Leaf className="h-5 w-5 text-luxury-gold" />
                </div>
                <div>
                  <h4 className="font-playfair text-base font-bold text-luxury-white">Dietary Customization</h4>
                  <p className="font-poppins text-xs text-gray-400">Inform our chefs of allergies, keto, or vegan diets in advance.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="rounded-3xl glass-dark border border-luxury-gold/20 p-8 md:p-10 shadow-2xl relative"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. john@luxury.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins"
                    />
                  </div>
                </div>

                {/* Row 2: Phone and Guests */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +1 555 0199"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> Party Size (Guests)
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-gold focus:outline-none focus:border-luxury-gold font-poppins cursor-pointer"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> Date Selection
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins cursor-pointer"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> Dining Slot
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl px-4 py-3 text-xs text-luxury-gold focus:outline-none focus:border-luxury-gold font-poppins cursor-pointer"
                    >
                      <option value="12:00">Lunch - 12:00 PM</option>
                      <option value="13:30">Lunch - 01:30 PM</option>
                      <option value="18:00">Dinner - 06:00 PM</option>
                      <option value="19:30">Dinner - 07:30 PM</option>
                      <option value="21:00">Dinner - 09:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Dietary Needs */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins">Dietary Focus</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Vegan', 'Keto / Paleo', 'Standard'].map(opt => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setFormData(prev => ({ ...prev, dietary: opt.toLowerCase() }))}
                        className={`py-2 px-3 border rounded-xl text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                          formData.dietary === opt.toLowerCase()
                            ? 'bg-luxury-gold border-luxury-gold text-luxury-matteBlack font-bold shadow-md'
                            : 'bg-luxury-emerald/10 border-luxury-gold/20 text-gray-300 hover:border-luxury-gold'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest font-poppins">Special requests / Notes</label>
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="e.g. Anniversaries, seating preferences..."
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full bg-luxury-matteBlack/80 border border-luxury-gold/25 rounded-xl p-4 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins"
                  />
                </div>

                {/* Submit Booking */}
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full bg-gold-gradient hover:opacity-95 text-luxury-matteBlack text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-full transition-all duration-300 transform active:scale-95 shadow-xl"
                >
                  {submitted ? 'Table Confirmed!' : 'Request Luxury Reservation'}
                </button>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
