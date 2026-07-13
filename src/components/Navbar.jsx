import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Heart, Sun, Moon, Menu as MenuIcon, X, Calendar, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onCartOpen, onWishlistOpen }) {
  const { theme, toggleTheme, getCartCount, wishlist } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Everyday Diet', href: '#everyday-diet' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-luxury-matteBlack/80 dark:bg-luxury-matteBlack/80 shadow-2xl backdrop-blur-lg border-b border-luxury-gold/10'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="font-playfair text-2xl font-bold tracking-widest text-gold-gradient group-hover:scale-105 transition-transform duration-300">
              HEALTHY HUB
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-poppins text-sm uppercase tracking-widest font-medium hover:text-luxury-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-luxury-gold/10 transition-colors duration-300"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-luxury-gold" />
              ) : (
                <Moon className="h-5 w-5 text-luxury-emerald" />
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={onWishlistOpen}
              className="p-2.5 rounded-full hover:bg-luxury-gold/10 transition-colors duration-300 relative"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5 text-luxury-gold hover:fill-luxury-gold" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={onCartOpen}
              className="p-2.5 rounded-full hover:bg-luxury-gold/10 transition-colors duration-300 relative"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5 text-luxury-gold" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-luxury-gold text-luxury-emerald rounded-full text-[10px] flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              )}
            </button>

          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-luxury-gold/10"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-luxury-gold" />
              ) : (
                <Moon className="h-5 w-5 text-luxury-emerald" />
              )}
            </button>

            <button
              onClick={onCartOpen}
              className="p-2 rounded-full hover:bg-luxury-gold/10 relative"
            >
              <ShoppingBag className="h-5 w-5 text-luxury-gold" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-luxury-gold text-luxury-emerald rounded-full text-[10px] flex items-center justify-center font-bold">
                  {getCartCount()}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-luxury-gold/10"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-luxury-gold" />
              ) : (
                <MenuIcon className="h-6 w-6 text-luxury-gold" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-30 p-6 bg-luxury-matteBlack/95 border-b border-luxury-gold/10 backdrop-blur-xl flex flex-col gap-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-poppins text-lg uppercase tracking-wider hover:text-luxury-gold transition-colors font-medium border-b border-luxury-gold/5 pb-2"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 mt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onWishlistOpen();
                }}
                className="flex items-center gap-2 text-luxury-gold font-medium uppercase tracking-wider text-sm"
              >
                <Heart className="h-5 w-5" /> Wishlist ({wishlist.length})
              </button>


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
