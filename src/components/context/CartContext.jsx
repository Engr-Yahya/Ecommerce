import React, { createContext, useState, useEffect } from 'react';

// Create Cart Context
export const CartContext = createContext();

// Cart Provider Component
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Note: localStorage code commented for Claude.ai compatibility
  // In production, uncomment these for cart persistence

  // Load cart from localStorage on mount
  // useEffect(() => {
  //   try {
  //     const savedCart = localStorage.getItem('shoppingCart');
  //     if (savedCart) {
  //       const parsedCart = JSON.parse(savedCart);
  //       setCartItems(parsedCart);
  //     }
  //   } catch (error) {
  //     console.error('Error loading cart from localStorage:', error);
  //   }
  // }, []);

  // Save cart to localStorage whenever cart changes
  // useEffect(() => {
  //   try {
  //     localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
  //   } catch (error) {
  //     console.error('Error saving cart to localStorage:', error);
  //   }
  // }, [cartItems]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setIsLoading(true);
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already exists
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item to cart
        return [...prevItems, { 
          ...product, 
          quantity,
          addedAt: new Date().toISOString()
        }];
      }
    });
    
    // Show cart when item is added
    setIsCartOpen(true);
    setIsLoading(false);
  };

  // Remove item completely from cart
  const removeFromCart = (productId) => {
    setCartItems(prevItems => 
      prevItems.filter(item => item.id !== productId)
    );
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId 
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  // Increment item quantity
  const incrementQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrement item quantity
  const decrementQuantity = (productId) => {
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity - 1;
          return newQuantity <= 0 
            ? null 
            : { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean);
    });
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Check if item exists in cart
  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  // Get specific item from cart
  const getCartItem = (productId) => {
    return cartItems.find(item => item.id === productId);
  };

  // Calculate total cart value
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const itemPrice = item.salePrice || item.price || 0;
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  // Get total number of items in cart
  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Get unique products count
  const getUniqueItemsCount = () => {
    return cartItems.length;
  };

  // Calculate savings (original price vs sale price)
  const getTotalSavings = () => {
    return cartItems.reduce((savings, item) => {
      if (item.originalPrice && item.price && item.originalPrice > item.price) {
        const itemSavings = (item.originalPrice - item.price) * item.quantity;
        return savings + itemSavings;
      }
      return savings;
    }, 0);
  };

  // Get cart summary with shipping, tax, etc.
  const getCartSummary = () => {
    const subtotal = getCartTotal();
    const savings = getTotalSavings();
    const itemsCount = getCartItemsCount();
    const uniqueItemsCount = getUniqueItemsCount();
    
    // Shipping calculation
    const freeShippingThreshold = 2999;
    const shippingCost = subtotal >= freeShippingThreshold ? 0 : 299;
    const freeShippingRemaining = Math.max(0, freeShippingThreshold - subtotal);
    
    // Tax calculation (17% GST for Pakistan)
    const taxRate = 0.17;
    const tax = Math.round(subtotal * taxRate);
    
    const total = subtotal + shippingCost + tax;

    return {
      subtotal,
      savings,
      tax,
      shippingCost,
      total,
      itemsCount,
      uniqueItemsCount,
      freeShippingRemaining,
      qualifiesForFreeShipping: subtotal >= freeShippingThreshold
    };
  };

  // Toggle cart visibility
  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  // Open cart
  const openCart = () => {
    setIsCartOpen(true);
  };

  // Close cart
  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Context value
  const contextValue = {
    // State
    cartItems,
    isCartOpen,
    isLoading,
    
    // Basic Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    
    // Cart visibility
    toggleCart,
    openCart,
    closeCart,
    
    // Utility functions
    isInCart,
    getCartItem,
    getCartTotal,
    getCartItemsCount,
    getUniqueItemsCount,
    getTotalSavings,
    getCartSummary,
    
    // Advanced setters
    setCartItems,
    setIsCartOpen,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;