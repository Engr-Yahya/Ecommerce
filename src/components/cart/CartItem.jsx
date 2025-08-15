import React from 'react';
import { Plus, Minus, Trash2, Heart } from 'lucide-react';

// Individual Cart Item Component
function CartItem({ item, onUpdateQuantity, onRemove, onToggleWishlist }) {
  
  // Format price in Pakistani Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price || 0);
  };

  // Calculate item savings
  const itemSavings = item.originalPrice && item.originalPrice > item.price 
    ? (item.originalPrice - item.price) * item.quantity 
    : 0;

  // Handle quantity change with validation
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) {
      onRemove(item.id);
    } else {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div className="flex items-center space-x-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
      {/* Product Image */}
      <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 relative">
        <img
          src={item.images?.[0] || item.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&q=80'}
          alt={item.name || 'Product'}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Discount Badge */}
        {item.originalPrice && item.originalPrice > item.price && (
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
            {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800 truncate text-sm sm:text-base">
              {item.name || 'Unknown Product'}
            </h3>
            
            {item.category && (
              <p className="text-sm text-slate-600 mt-0.5">{item.category}</p>
            )}
            
            {item.variant && (
              <p className="text-xs text-slate-500 mt-0.5">
                {typeof item.variant === 'string' ? item.variant : 
                 `${item.variant.color || ''} ${item.variant.size || ''}`.trim()}
              </p>
            )}

            {/* Price Section */}
            <div className="flex items-center space-x-2 mt-2">
              <span className="font-bold text-emerald-600 text-sm sm:text-base">
                {formatPrice(item.price)}
              </span>
              
              {item.originalPrice && item.originalPrice > item.price && (
                <span className="text-xs text-slate-500 line-through">
                  {formatPrice(item.originalPrice)}
                </span>
              )}
              
              {itemSavings > 0 && (
                <span className="text-xs text-green-600 font-medium">
                  Save {formatPrice(itemSavings)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            {item.stock !== undefined && (
              <div className="mt-1">
                {item.stock > 0 ? (
                  <span className="text-xs text-green-600">
                    {item.stock < 5 ? `Only ${item.stock} left` : 'In Stock'}
                  </span>
                ) : (
                  <span className="text-xs text-red-600">Out of Stock</span>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          {onToggleWishlist && (
            <button
              onClick={() => onToggleWishlist(item)}
              className="text-slate-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors ml-2"
              aria-label="Add to wishlist"
            >
              <Heart size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2 bg-slate-50 rounded-lg p-1">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center bg-white hover:bg-slate-100 rounded-md transition-colors border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={item.quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        
        <div className="flex flex-col items-center px-2">
          <span className="font-semibold text-sm min-w-[20px] text-center">
            {item.quantity}
          </span>
          <span className="text-xs text-slate-500">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center bg-white hover:bg-slate-100 rounded-md transition-colors border border-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={item.stock !== undefined && item.quantity >= item.stock}
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
        aria-label="Remove from cart"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

// Enhanced Cart Item with additional features
export function EnhancedCartItem({ item, onUpdateQuantity, onRemove, onToggleWishlist, className = '' }) {
  return (
    <div className={`group relative ${className}`}>
      <CartItem 
        item={item}
        onUpdateQuantity={onUpdateQuantity}
        onRemove={onRemove}
        onToggleWishlist={onToggleWishlist}
      />
      
      {/* Loading overlay */}
      {item.isUpdating && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-lg">
          <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}

// Compact Cart Item for smaller spaces
export function CompactCartItem({ item, onUpdateQuantity, onRemove }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price || 0);
  };

  return (
    <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200">
      {/* Product Image */}
      <div className="w-12 h-12 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.images?.[0] || item.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80'}
          alt={item.name || 'Product'}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm text-slate-800 truncate">{item.name}</h4>
        <div className="flex items-center justify-between mt-1">
          <span className="font-semibold text-emerald-600 text-sm">
            {formatPrice(item.price)}
          </span>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="w-6 h-6 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full"
            >
              <Minus size={10} />
            </button>
            <span className="text-xs font-medium w-6 text-center">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-6 h-6 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full"
            >
              <Plus size={10} />
            </button>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-400 hover:text-red-600 p-1"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

export default CartItem;