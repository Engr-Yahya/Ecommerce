import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

// Custom hook to use Cart Context
export const UseCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  return context;
};

// Additional custom hooks for specific cart operations

// Hook for cart items management
export const useCartItems = () => {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    isInCart,
    getCartItem
  } = useCart();

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    isInCart,
    getCartItem
  };
};

// Hook for cart calculations
export const useCartCalculations = () => {
  const {
    getCartTotal,
    getCartItemsCount,
    getUniqueItemsCount,
    getTotalSavings,
    getCartSummary
  } = useCart();

  return {
    getCartTotal,
    getCartItemsCount,
    getUniqueItemsCount,
    getTotalSavings,
    getCartSummary
  };
};

// Hook for cart visibility
export const useCartVisibility = () => {
  const {
    isCartOpen,
    toggleCart,
    openCart,
    closeCart
  } = useCart();

  return {
    isCartOpen,
    toggleCart,
    openCart,
    closeCart
  };
};

// Hook for cart status checks
export const useCartStatus = () => {
  const { cartItems, isLoading, getCartItemsCount, getCartSummary } = UseCart();
  
  const isEmpty = cartItems.length === 0;
  const hasItems = cartItems.length > 0;
  const itemCount = getCartItemsCount();
  const summary = getCartSummary();

  return {
    isEmpty,
    hasItems,
    itemCount,
    isLoading,
    qualifiesForFreeShipping: summary.qualifiesForFreeShipping,
    freeShippingRemaining: summary.freeShippingRemaining
  };
};

// Hook for product-specific cart operations
export const useProductCart = (productId) => {
  const { 
    isInCart, 
    getCartItem, 
    addToCart, 
    removeFromCart, 
    incrementQuantity, 
    decrementQuantity 
  } = useCart();

  const inCart = isInCart(productId);
  const cartItem = getCartItem(productId);
  const quantity = cartItem?.quantity || 0;

  const addProduct = (product, qty = 1) => {
    addToCart(product, qty);
  };

  const removeProduct = () => {
    removeFromCart(productId);
  };

  const incrementProduct = () => {
    incrementQuantity(productId);
  };

  const decrementProduct = () => {
    decrementQuantity(productId);
  };

  return {
    inCart,
    quantity,
    cartItem,
    addProduct,
    removeProduct,
    incrementProduct,
    decrementProduct
  };
};

// Hook for formatted prices (Pakistani Rupees)
export const useCartPricing = () => {
  const { getCartTotal, getCartSummary } = UseCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price || 0);
  };

  const formattedTotal = formatPrice(getCartTotal());
  const summary = getCartSummary();
  
  const formattedSummary = {
    subtotal: formatPrice(summary.subtotal),
    savings: formatPrice(summary.savings),
    tax: formatPrice(summary.tax),
    shipping: summary.shippingCost === 0 ? 'Free' : formatPrice(summary.shippingCost),
    total: formatPrice(summary.total),
    freeShippingRemaining: formatPrice(summary.freeShippingRemaining)
  };

  return {
    formatPrice,
    formattedTotal,
    formattedSummary,
    summary
  };
};

// Default export
export default UseCart;