import React, { useState } from 'react';
import { ArrowUp, Shield, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-luxury-matteBlack border-t border-luxury-gold/15 pt-16 pb-8 overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-20 w-80 bg-luxury-emerald/20 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-luxury-gold/10">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-6 space-y-4">
            <span className="font-playfair text-xl font-bold tracking-widest text-gold-gradient">
              HEALTHY HUB
            </span>
            <p className="font-poppins text-xs text-gray-400 leading-relaxed font-light max-w-sm">
              Luxury wellness cuisine crafted from nature's finest ingredients. Bringing michelin-star art and Ayurvedic science to the fine dining table.
            </p>
            <div className="flex gap-4 pt-2">
              {[
                { 
                  icon: (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
                    </svg>
                  ), 
                  href: 'https://instagram.com' 
                },
                { 
                  icon: (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  ), 
                  href: 'https://facebook.com' 
                },
                { 
                  icon: (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                    </svg>
                  ), 
                  href: 'https://twitter.com' 
                }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 border border-luxury-gold/20 hover:border-luxury-gold rounded-full text-luxury-gold hover:text-white transition-all duration-300 flex items-center justify-center"
                  aria-label="Social Link"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>


          {/* Newsletter subscription box */}
          <div className="md:col-span-6 space-y-4">
            <h4 className="font-playfair text-sm font-bold text-luxury-white uppercase tracking-wider">The Journal</h4>
            <p className="font-poppins text-xs text-gray-400 font-light leading-relaxed">
              Subscribe to receive private dining invitations, seasonal menus, and cellular longevity research notes.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="contact@healthyhub.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-luxury-emerald/10 border border-luxury-gold/25 rounded-full px-4 py-2.5 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins placeholder-gray-600"
              />
              <button
                type="submit"
                className="bg-luxury-gold text-luxury-matteBlack hover:bg-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300"
              >
                {subscribed ? 'Subscribed!' : 'Join'}
              </button>
            </form>
          </div>

        </div>

        {/* Lower Row: Copyright, Safety, Back to top */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-[11px] text-gray-500 font-poppins gap-4">
          <div className="flex items-center gap-1">
            <span>&copy; {new Date().getFullYear()} Healthy Hub. All Rights Reserved. Crafted with</span>
            <Heart className="h-3 w-3 text-luxury-gold fill-luxury-gold" />
            <span>for luxury wellness.</span>
          </div>

          <div className="flex gap-6 items-center">
            <a href="#about" className="hover:text-luxury-gold flex items-center gap-1">
              <Shield className="h-3.5 w-3.5" /> Organic Traceability Guarantee
            </a>
            
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 bg-luxury-emerald/10 hover:bg-luxury-gold hover:text-luxury-matteBlack border border-luxury-gold/20 p-2.5 rounded-full transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
