import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, Eye, Badge } from 'lucide-react';

function ProductCard({ product, onAddToCart, onToggleWishlist }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sample product data structure
  const sampleProduct = {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: 449900,
    originalPrice: 499900,
    discount: 10,
    rating: 4.5,
    reviewCount: 1250,
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"
    ],
    badge: "Best Seller",
    category: "Electronics",
    inStock: true,
    features: ["128GB Storage", "Pro Camera", "Titanium Build"]
  };

  // Use prop or sample data
  const productData = product || sampleProduct;

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    if (onToggleWishlist) onToggleWishlist(productData.id);
  };

  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(productData);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" style={{ clipPath: 'inset(0 50% 0 0)' }} />);
      } else {
        stars.push(<Star key={i} size={16} className="text-slate-300" />);
      }
    }
    return stars;
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        {/* Product Badge */}
        {productData.badge && (
          <div className="absolute top-3 left-3 z-20">
            <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {productData.badge}
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {productData.discount > 0 && (
          <div className="absolute top-3 right-3 z-20">
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              -{productData.discount}%
            </span>
          </div>
        )}

        {/* Product Image */}
        <div className="relative h-64 bg-gray-100">
          <img
            src={productData.images[currentImageIndex]}
            alt={productData.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80";
            }}
          />

          {/* Image Navigation Dots */}
          {productData.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {productData.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Quick Action Buttons */}
          <div className={`absolute top-3 right-3 flex flex-col space-y-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            {/* Wishlist Button */}
            <button
              onClick={handleWishlistToggle}
              className={`p-2 rounded-full transition-colors ${
                isWishlisted 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white bg-opacity-90 text-slate-600 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart size={16} className={isWishlisted ? 'fill-current' : ''} />
            </button>

            {/* Quick View Button */}
            <button className="p-2 bg-white bg-opacity-90 rounded-full text-slate-600 hover:bg-slate-800 hover:text-white transition-colors">
              <Eye size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <p className="text-emerald-600 text-sm font-medium mb-1">
          {productData.category}
        </p>

        {/* Product Name */}
        <h3 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-2 hover:text-emerald-600 transition-colors">
          {productData.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex space-x-1">
            {renderStars(productData.rating)}
          </div>
          <span className="text-sm text-slate-600">
            ({productData.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Features */}
        {productData.features && productData.features.length > 0 && (
          <div className="mb-3">
            {productData.features.slice(0, 2).map((feature, index) => (
              <span key={index} className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded mr-1 mb-1">
                {feature}
              </span>
            ))}
          </div>
        )}

        {/* Price Section */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-2xl font-bold text-slate-800">
            {formatPrice(productData.price)}
          </span>
          {productData.originalPrice && productData.originalPrice > productData.price && (
            <span className="text-sm text-slate-500 line-through">
              {formatPrice(productData.originalPrice)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-sm font-medium ${
            productData.inStock 
              ? 'text-green-600' 
              : 'text-red-600'
          }`}>
            {productData.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!productData.inStock}
          className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
            productData.inStock
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart size={18} />
          <span>
            {productData.inStock ? 'Add to Cart' : 'Out of Stock'}
          </span>
        </button>
      </div>
    </div>
  );
}

export default ProductCard;