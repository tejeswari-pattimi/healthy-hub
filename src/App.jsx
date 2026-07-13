import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EverydayDiet from './components/EverydayDiet';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import './App.css';

function MainApp() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-luxury-matteBlack text-luxury-white overflow-hidden selection:bg-luxury-gold selection:text-luxury-emerald">
      {/* Structural Accent blur overlays */}
      <div className="absolute top-0 right-0 h-[600px] w-[600px] bg-luxury-emerald/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[1200px] left-0 h-[500px] w-[500px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Header */}
      <Navbar 
        onCartOpen={() => setIsCartOpen(true)} 
        onWishlistOpen={() => setIsWishlistOpen(true)} 
      />

      {/* Section Layouts */}
      <main>
        <Hero />
        <About />
        <EverydayDiet />
        <Reviews />
        <Contact />
      </main>

      {/* Footer Removed */}

      {/* E-Commerce Overlays */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
