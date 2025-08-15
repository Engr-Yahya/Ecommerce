import React from 'react';
import { ShoppingCart as CartIcon, X, ArrowRight, Package, CreditCard, Gift, Truck } from 'lucide-react';
import { UseCart, useCartPricing, useCartStatus } from '../hooks/UseCart';
import CartItem from './CartItem';
// import CartItem from './CartItem';

// Shopping Cart Sidebar Component
function ShoppingCartSidebar() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartItemsCount
  } = UseCart();

  const { formattedSummary, summary } = useCartPricing();
  const { isEmpty, hasItems } = useCartStatus();

  const handleCheckout = () => {
    // Add checkout logic here
    console.log('Proceeding to checkout...', summary);
    alert('Checkout functionality will be implemented soon!');
  };

  return (
    <>
      {/* Overlay with transparent blur effect */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-all duration-300"
          onClick={closeCart}
        />
      )}

      {/* Cart Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-slate-50 shadow-2xl z-50 transform transition-transform duration-300 flex flex-col ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header - Fixed */}
        <div className="bg-white border-b border-slate-200 p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <CartIcon size={24} className="text-emerald-600" />
                {hasItems && (
                  <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {getCartItemsCount()}
                  </div>
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800">Shopping Cart</h2>
                <p className="text-sm text-slate-600">
                  {hasItems ? `${summary.uniqueItemsCount} products` : 'Empty cart'}
                </p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress */}
          {hasItems && !summary.qualifiesForFreeShipping && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <div className="flex items-center justify-between text-sm mb-2">
                <div className="flex items-center space-x-2">
                  <Truck size={16} className="text-amber-600" />
                  <span className="text-amber-800 font-medium">Free shipping progress</span>
                </div>
                <span className="text-amber-600 font-bold">
                  {formattedSummary.freeShippingRemaining} to go!
                </span>
              </div>
              <div className="w-full bg-amber-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-amber-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((summary.subtotal / 2999) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Free Shipping Achieved */}
          {hasItems && summary.qualifiesForFreeShipping && (
            <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-emerald-700">
                <Package size={16} />
                <span className="font-medium">🎉 Congratulations! You get free shipping</span>
              </div>
            </div>
          )}

          {/* Savings Banner */}
          {hasItems && summary.savings > 0 && (
            <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-green-700">
                <Gift size={16} />
                <span className="font-medium">
                  You're saving {formattedSummary.savings} on this order!
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Cart Items - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 min-h-0">
          {isEmpty ? (
            <EmptyCartState onClose={closeCart} />
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={`${item.id}-${item.variant?.id || 'default'}`}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}

              {/* Quick Actions */}
              <div className="pt-4 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-800 text-sm font-medium py-2 px-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={closeCart}
                    className="text-emerald-600 hover:text-emerald-800 text-sm font-medium py-2 px-4 border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer/Checkout - Fixed */}
        {hasItems && (
          <div className="bg-white border-t border-slate-200 p-4 flex-shrink-0">
            {/* Order Summary */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal ({summary.itemsCount} items)</span>
                <span className="font-medium">{formattedSummary.subtotal}</span>
              </div>
              
              {summary.savings > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">You Save</span>
                  <span className="font-medium text-green-600">-{formattedSummary.savings}</span>
                </div>
              )}
              
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Shipping</span>
                <span className={`font-medium ${summary.shippingCost === 0 ? 'text-emerald-600' : ''}`}>
                  {formattedSummary.shipping}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax (GST)</span>
                <span className="font-medium">{formattedSummary.tax}</span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-lg">Total</span>
                  <div className="text-right">
                    <span className="font-bold text-xl text-emerald-600">
                      {formattedSummary.total}
                    </span>
                    {summary.savings > 0 && (
                      <div className="text-xs text-slate-500">
                        Original: PKR {(summary.total + summary.savings).toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Checkout Buttons */}
            <div className="space-y-3">
              <button 
                onClick={handleCheckout}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 hover:shadow-lg transform hover:scale-[1.02]"
              >
                <CreditCard size={18} />
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <button className="py-2 px-3 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg font-medium transition-colors">
                  Save for Later
                </button>
                <button className="py-2 px-3 border border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-lg font-medium transition-colors">
                  Share Cart
                </button>
              </div>
            </div>

            {/* Security Badge */}
            <div className="mt-3 text-center">
              <div className="flex items-center justify-center space-x-2 text-xs text-slate-500">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Secure SSL encrypted checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Empty Cart State Component
function EmptyCartState({ onClose }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <div className="bg-slate-100 rounded-full p-8 mb-6">
        <CartIcon size={64} className="text-slate-400" />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-700 mb-3">
        Your cart is empty
      </h3>
      
      <p className="text-slate-500 mb-6 leading-relaxed">
        Looks like you haven't added anything to your cart yet. 
        Start shopping to find amazing products!
      </p>
      
      <div className="space-y-3 w-full max-w-sm">
        <button
          onClick={onClose}
          className="w-full bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600 transition-colors font-medium flex items-center justify-center space-x-2"
        >
          <span>Start Shopping</span>
          <ArrowRight size={18} />
        </button>
        
        <button className="w-full text-emerald-600 hover:text-emerald-700 py-2 font-medium transition-colors">
          Browse Categories
        </button>
      </div>

      {/* Quick suggestions */}
      <div className="mt-8 w-full">
        <h4 className="text-sm font-medium text-slate-600 mb-3">Popular categories</h4>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Electronics', 'Fashion', 'Home', 'Beauty'].map((category) => (
            <button
              key={category}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-full transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Cart Page Component (for full-page cart view)
export function CartPage() {
  const { cartItems } = useCart();
  const { formattedSummary, summary } = useCartPricing();
  const { isEmpty, hasItems } = useCartStatus();

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <EmptyCartState onClose={() => window.history.back()} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">
              Shopping Cart ({summary.itemsCount} items)
            </h1>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              {/* Summary content similar to sidebar */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Shopping Cart Component (Sidebar by default)
function ShoppingCart() {
  return <ShoppingCartSidebar />;
}

// Export all components
export { ShoppingCartSidebar };
export default ShoppingCart;