import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Theme State (Default: dark mode for luxury cinematic feel)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark';
  });

  // Shopping Cart State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Reservation State
  const [reservations, setReservations] = useState(() => {
    const saved = localStorage.getItem('reservations');
    return saved ? JSON.parse(saved) : [];
  });

  // Notification Toast State
  const [toast, setToast] = useState(null);

  // Sync theme with DOM and localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync Cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Sync Wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync Reservations to localStorage
  useEffect(() => {
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    showToast(`Switched to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, 'info');
  };

  // Cart Functions
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        showToast(`Increased quantity of ${item.name} in cart`);
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      showToast(`${item.name} added to cart`);
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => {
      const item = prevCart.find(cartItem => cartItem.id === itemId);
      if (item) {
        showToast(`${item.name} removed from cart`, 'info');
      }
      return prevCart.filter(cartItem => cartItem.id !== itemId);
    });
  };

  const updateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, quantity }
          : cartItem
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast('Cart cleared', 'info');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Wishlist Functions
  const toggleWishlist = (item) => {
    setWishlist(prevWishlist => {
      const exists = prevWishlist.some(wItem => wItem.id === item.id);
      if (exists) {
        showToast(`${item.name} removed from wishlist`, 'info');
        return prevWishlist.filter(wItem => wItem.id !== item.id);
      } else {
        showToast(`${item.name} added to wishlist`);
        return [...prevWishlist, item];
      }
    });
  };

  const isInWishlist = (itemId) => {
    return wishlist.some(item => item.id === itemId);
  };

  // Reservation Functions
  const createReservation = (details) => {
    const newReservation = {
      id: `res-${Date.now()}`,
      dateCreated: new Date().toISOString(),
      ...details
    };
    setReservations(prev => [newReservation, ...prev]);
    showToast(`Table successfully reserved for ${details.name}!`, 'success');
    return newReservation;
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        reservations,
        createReservation,
        toast,
        showToast
      }}
    >
      {children}
      {/* Toast Notification Element */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-luxury-gold/30 bg-luxury-emerald/90 px-6 py-3 text-sm text-luxury-white shadow-2xl backdrop-blur-md transition-all duration-300 animate-bounce">
          <div className={`h-2.5 w-2.5 rounded-full ${toast.type === 'success' ? 'bg-luxury-gold' : 'bg-blue-400'}`} />
          <span className="font-poppins tracking-wide font-medium">{toast.message}</span>
        </div>
      )}
    </AppContext.Provider>
  );
};
