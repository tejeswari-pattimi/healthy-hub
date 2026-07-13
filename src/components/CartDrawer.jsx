import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useApp();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toLowerCase() === 'healthy10') {
      setDiscountApplied(true);
    }
  };

  const finalTotal = discountApplied ? getCartTotal() * 0.9 : getCartTotal();

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      onClose();
    }, 3000);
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
                <ShoppingBag className="h-6 w-6 text-luxury-gold" />
                <h2 className="font-playfair text-xl font-bold tracking-wider">Your Order</h2>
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
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 animate-fade-in-up">
                  <div className="h-16 w-16 bg-luxury-gold/10 rounded-full flex items-center justify-center border border-luxury-gold animate-bounce">
                    <Sparkles className="h-8 w-8 text-luxury-gold" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-gold-gradient">Order Placed!</h3>
                  <p className="font-poppins text-sm text-gray-400 max-w-xs">
                    Your luxury wellness cuisine is being prepared with the freshest ingredients by our artisan chefs.
                  </p>
                  <div className="text-xs text-luxury-gold font-medium uppercase tracking-widest pt-2">
                    Estimated Time: 25-30 Mins
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-20">
                  <ShoppingBag className="h-12 w-12 text-luxury-gold/30 mb-4" />
                  <p className="font-playfair text-lg font-medium text-gray-300">Your basket is empty</p>
                  <p className="text-sm mt-1 max-w-xs">Explore our luxury wellness menu to add premium crafted items.</p>
                </div>
              ) : (
                cart.map((item) => (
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
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-luxury-gold/30 rounded-full py-1 px-3">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="p-0.5 text-luxury-gold hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="mx-2 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="p-0.5 text-luxury-gold hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-500 hover:text-red-400 p-1 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cart.length > 0 && !checkoutSuccess && (
              <div className="border-t border-luxury-gold/10 pt-6 space-y-4">
                {/* Promo Code */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (HEALTHY10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-luxury-emerald/20 border border-luxury-gold/20 rounded-full px-4 py-2 text-xs text-luxury-white focus:outline-none focus:border-luxury-gold font-poppins placeholder-gray-500"
                  />
                  <button
                    type="submit"
                    className="border border-luxury-gold hover:bg-luxury-gold hover:text-luxury-matteBlack text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300"
                  >
                    Apply
                  </button>
                </form>

                {discountApplied && (
                  <div className="flex justify-between items-center text-xs text-luxury-gold font-medium">
                    <span>Discount (10% Applied)</span>
                    <span>-${(getCartTotal() * 0.1).toFixed(2)}</span>
                  </div>
                )}

                {/* Pricing Summary */}
                <div className="flex justify-between items-center border-t border-luxury-gold/5 pt-3">
                  <span className="font-playfair text-lg font-bold">Total Cost</span>
                  <span className="font-poppins text-xl font-bold text-gold-gradient">${finalTotal.toFixed(2)}</span>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-gold-gradient hover:opacity-90 text-luxury-matteBlack font-poppins text-xs font-bold uppercase tracking-widest py-4 px-6 rounded-full flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-95"
                >
                  Confirm Order (${finalTotal.toFixed(2)})
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
