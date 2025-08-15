import React, { useState, createContext, useContext, useEffect } from 'react';
import { ShoppingCart as CartIcon, Plus, Minus, Trash2, X, ArrowRight, Package, CreditCard } from 'lucide-react';

// Cart Context for global state management
const CartContext = createContext();

// Cart Provider Component
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
    setIsCartOpen(true); // Show cart when item added
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartItemsCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Cart Item Component
function CartItem({ item, onUpdateQuantity, onRemove }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-slate-200">
      {/* Product Image */}
      <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.images?.[0] || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&q=80'}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-800 truncate">{item.name}</h3>
        <p className="text-sm text-slate-600">{item.category}</p>
        <div className="flex items-center space-x-2 mt-1">
          <span className="font-bold text-emerald-600">{formatPrice(item.price)}</span>
          {item.originalPrice && item.originalPrice > item.price && (
            <span className="text-xs text-slate-500 line-through">
              {formatPrice(item.originalPrice)}
            </span>
          )}
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

// Shopping Cart Sidebar Component
function ShoppingCartSidebar() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartItemsCount
  } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const shippingThreshold = 2999;
  const currentTotal = getCartTotal();
  const freeShippingRemaining = shippingThreshold - currentTotal;

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Cart Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-slate-50 shadow-2xl z-50 transform transition-transform duration-300 ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CartIcon size={24} className="text-emerald-600" />
              <h2 className="text-lg font-semibold">Shopping Cart</h2>
              <span className="bg-emerald-100 text-emerald-600 px-2 py-1 rounded-full text-sm font-medium">
                {getCartItemsCount()}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-slate-500 hover:text-slate-700 p-1"
            >
              <X size={24} />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {currentTotal > 0 && currentTotal < shippingThreshold && (
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Free shipping progress</span>
                <span className="text-emerald-600 font-medium">
                  {formatPrice(freeShippingRemaining)} to go!
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((currentTotal / shippingThreshold) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}

          {currentTotal >= shippingThreshold && (
            <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
              <div className="flex items-center space-x-2 text-emerald-700">
                <Package size={16} />
                <span className="font-medium">Congratulations! You get free shipping</span>
              </div>
            </div>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="bg-slate-100 rounded-full p-6 mb-4">
                <CartIcon size={48} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-600 mb-2">Your cart is empty</h3>
              <p className="text-slate-500 mb-4">Add some products to get started!</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}

              {/* Clear Cart Button */}
              <button
                onClick={clearCart}
                className="w-full text-red-600 hover:text-red-800 text-sm font-medium py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                Clear All Items
              </button>
            </div>
          )}
        </div>

        {/* Footer/Checkout */}
        {cartItems.length > 0 && (
          <div className="bg-white border-t border-slate-200 p-4">
            {/* Order Summary */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-medium">{formatPrice(currentTotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Shipping</span>
                <span className="font-medium text-emerald-600">
                  {currentTotal >= shippingThreshold ? 'Free' : formatPrice(299)}
                </span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-lg text-emerald-600">
                    {formatPrice(currentTotal + (currentTotal >= shippingThreshold ? 0 : 299))}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <CreditCard size={18} />
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-full border border-slate-300 text-slate-700 hover:bg-slate-50 py-3 rounded-lg font-medium transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Main Shopping Cart Component (can be used as page or sidebar)
function ShoppingCart() {
  return <ShoppingCartSidebar />;
}

export default ShoppingCart;