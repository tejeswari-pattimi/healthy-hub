import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WishlistDrawer({ isOpen, onClose }) {
  const { wishlist, toggleWishlist, addToCart } = useApp();

  const handleAddToCart = (item) => {
    addToCart(item);
    toggleWishlist(item); // Remove from wishlist on adding to cart
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-luxury-matteBlack border-l border-luxury-gold/20 flex flex-col justify-between shadow-2xl p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-luxury-gold/10 pb-4">
              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6 text-luxury-gold fill-luxury-gold" />
                <h2 className="font-playfair text-xl font-bold tracking-wider">Your Wishlist</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-luxury-gold/10 text-luxury-gold transition-colors duration-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto py-6 space-y-4">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-20">
                  <Heart className="h-12 w-12 text-luxury-gold/30 mb-4" />
                  <p className="font-playfair text-lg font-medium text-gray-300">Your wishlist is empty</p>
                  <p className="text-sm mt-1 max-w-xs">Save premium dishes here to easily order them later.</p>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 rounded-xl glass-dark border border-luxury-gold/10 hover:border-luxury-gold/30 transition-all duration-300 group"
                  >
                    <div className="h-20 w-20 rounded-lg overflow-hidden border border-luxury-gold/10 flex-shrink-0 bg-luxury-emerald/20">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-playfair text-base font-bold text-luxury-white leading-tight">{item.name}</h4>
                          <span className="font-poppins text-sm font-semibold text-luxury-gold">${item.price.toFixed(2)}</span>
                        </div>
                        <p className="text-[11px] text-gray-400 line-clamp-1 mt-1">{item.benefit}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        {/* Add to Cart */}
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex items-center gap-1.5 border border-luxury-gold hover:bg-luxury-gold hover:text-luxury-matteBlack text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-full transition-all duration-300"
                        >
                          <ShoppingBag className="h-3 w-3" /> Add to Order
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="text-gray-500 hover:text-red-400 p-1 transition-colors"
                          aria-label="Remove from Wishlist"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Info */}
            <div className="border-t border-luxury-gold/10 pt-4 text-center text-xs text-gray-500">
              <p>Free contactless home delivery on orders over $50</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
