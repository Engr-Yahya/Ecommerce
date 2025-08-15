import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  Grid, 
  List, 
  ChevronDown, 
  Search, 
  SlidersHorizontal, 
  Star,
  Heart,
  ShoppingCart,
  Eye,
  Zap,
  X
} from 'lucide-react';
import { useCart } from '../cart/ShoppingCart';

// Enhanced ProductCard Component with Navigation
function ProductCard({ product, viewMode = 'grid', onProductClick, onQuickView }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const { addToCart } = useCart();

  const handleWishlistToggle = (e) => {
    e.stopPropagation(); // Prevent product click when clicking wishlist
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation(); // Prevent product click when adding to cart
    setAddingToCart(true);
    addToCart(product);
    
    setTimeout(() => {
      setAddingToCart(false);
    }, 600);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    onQuickView(product);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getBadgeColor = (badge) => {
    const colors = {
      'Best Seller': 'bg-emerald-500',
      'New Arrival': 'bg-blue-500',
      'Trending': 'bg-purple-500',
      'Editor\'s Choice': 'bg-orange-500',
      'Sale': 'bg-red-500',
      'Hot Deal': 'bg-pink-500'
    };
    return colors[badge] || 'bg-gray-500';
  };

  if (viewMode === 'list') {
    return (
      <div 
        className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
        onClick={() => onProductClick(product)}
      >
        <div className="flex">
          {/* Image */}
          <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            {product.badge && (
              <div className={`absolute top-3 left-3 ${getBadgeColor(product.badge)} text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center`}>
                <Zap size={12} className="mr-1" />
                {product.badge}
              </div>
            )}
            {product.discount > 0 && (
              <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                -{product.discount}%
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-emerald-600 text-sm font-medium mb-1">{product.category}</p>
                <h3 className="text-xl font-semibold text-slate-800 mb-2 hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < Math.floor(product.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600 ml-2">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl font-bold text-slate-800">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-slate-500 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2 ml-4">
                <button
                  onClick={handleWishlistToggle}
                  className={`p-2 rounded-full transition-colors ${
                    isWishlisted 
                      ? 'bg-red-500 text-white' 
                      : 'bg-slate-100 text-slate-600 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
                <button 
                  onClick={handleQuickView}
                  className="p-2 bg-slate-100 text-slate-600 hover:bg-emerald-500 hover:text-white rounded-full transition-colors"
                  title="Quick View"
                >
                  <Eye size={18} />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={addingToCart}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                addingToCart
                  ? 'bg-emerald-400 text-white cursor-not-allowed'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg'
              }`}
            >
              <ShoppingCart size={18} />
              <span>{addingToCart ? 'Adding...' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
      onClick={() => onProductClick(product)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className={`absolute top-3 left-3 ${getBadgeColor(product.badge)} text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center`}>
            <Zap size={12} className="mr-1" />
            {product.badge}
          </div>
        )}

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount}%
          </div>
        )}

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-2">
            <button 
              onClick={handleQuickView}
              className="bg-white text-slate-800 p-2 rounded-full hover:bg-emerald-500 hover:text-white transition-colors"
              title="Quick View"
            >
              <Eye size={18} />
            </button>
            <button 
              onClick={handleWishlistToggle}
              className={`p-2 rounded-full transition-colors ${
                isWishlisted 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white text-slate-800 hover:bg-red-500 hover:text-white'
              }`}
              title="Add to Wishlist"
            >
              <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-emerald-600 font-medium uppercase tracking-wide mb-1">
          {product.category}
        </p>

        {/* Product Name */}
        <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-slate-600 ml-2">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-emerald-600">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-slate-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={addingToCart}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
            addingToCart
              ? 'bg-emerald-400 text-white cursor-not-allowed'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg'
          }`}
        >
          <ShoppingCart size={16} />
          <span>{addingToCart ? 'Adding...' : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  );
}

// Quick View Modal Component
function QuickViewModal({ product, isOpen, onClose }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Quick View</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded border-2 overflow-hidden ${
                      selectedImage === index ? 'border-emerald-500' : 'border-gray-200'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <p className="text-emerald-600 font-medium">{product.category}</p>
              <h3 className="text-2xl font-bold text-slate-800">{product.name}</h3>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < Math.floor(product.rating) 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-slate-600">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-emerald-600">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-slate-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <button
              onClick={() => {
                addToCart(product);
                onClose();
              }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingCart size={18} />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => {
                // Here you would navigate to full product page
                console.log('Navigate to product:', product.id);
                onClose();
              }}
              className="w-full border border-emerald-500 text-emerald-600 hover:bg-emerald-50 py-3 rounded-lg font-semibold transition-colors"
            >
              View Full Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main ProductGrid Component
function ProductGrid({ onProductSelect }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filterCategory, setFilterCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Enhanced sample products data
  const sampleProducts = [
    {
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
      inStock: true
    },
    {
      id: 2,
      name: "MacBook Air M3",
      price: 324900,
      originalPrice: 349900,
      discount: 7,
      rating: 4.8,
      reviewCount: 890,
      images: [
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&q=80"
      ],
      badge: "New Arrival",
      category: "Electronics",
      inStock: true
    },
    {
      id: 3,
      name: "Nike Air Jordan 1",
      price: 28900,
      originalPrice: 32900,
      discount: 12,
      rating: 4.3,
      reviewCount: 567,
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&q=80"
      ],
      badge: "Trending",
      category: "Fashion",
      inStock: true
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      price: 45900,
      originalPrice: 52900,
      discount: 13,
      rating: 4.7,
      reviewCount: 1120,
      images: [
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"
      ],
      badge: "Editor's Choice",
      category: "Electronics",
      inStock: true
    },
    {
      id: 5,
      name: "Levi's Denim Jacket",
      price: 12900,
      originalPrice: 15900,
      discount: 19,
      rating: 4.2,
      reviewCount: 340,
      images: [
        "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=80",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80"
      ],
      badge: "Sale",
      category: "Fashion",
      inStock: true
    },
    {
      id: 6,
      name: "Gaming Chair Pro",
      price: 35900,
      originalPrice: 42900,
      discount: 16,
      rating: 4.4,
      reviewCount: 780,
      images: [
        "https://images.unsplash.com/photo-1586996292898-71f4036c4e07?w=400&q=80",
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80"
      ],
      badge: "Hot Deal",
      category: "Home & Living",
      inStock: true
    },
    {
      id: 7,
      name: "Samsung Galaxy S24 Ultra",
      price: 399999,
      originalPrice: 449999,
      discount: 11,
      rating: 4.7,
      reviewCount: 890,
      images: [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80"
      ],
      badge: "Hot Deal",
      category: "Electronics",
      inStock: true
    },
    {
      id: 8,
      name: "Adidas Ultraboost 22",
      price: 21999,
      originalPrice: 24999,
      discount: 12,
      rating: 4.5,
      reviewCount: 234,
      images: [
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80"
      ],
      badge: "Popular",
      category: "Fashion",
      inStock: true
    }
  ];

  const categories = ['all', 'Electronics', 'Fashion', 'Home & Living', 'Books', 'Sports'];

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setProducts(sampleProducts);
      setFilteredProducts(sampleProducts);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (filterCategory !== 'all') {
      filtered = filtered.filter(product => product.category === filterCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filterCategory, sortBy, priceRange, searchQuery]);

  const handleProductClick = (product) => {
    if (onProductSelect) {
      onProductSelect(product);
    } else {
      console.log('Product clicked:', product);
      // Default behavior - you can customize this
    }
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const clearAllFilters = () => {
    setFilterCategory('all');
    setSearchQuery('');
    setPriceRange([0, 1000000]);
    setSortBy('featured');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                <div className="h-64 bg-slate-200"></div>
                <div className="p-4">
                  <div className="h-4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-6 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded mb-4"></div>
                  <div className="h-12 bg-slate-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Featured Products</h2>
            <p className="text-slate-600">Discover our handpicked selection of premium products</p>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-4">
                {/* Filters Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    showFilters ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <SlidersHorizontal size={18} />
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                </div>

                {/* View Mode */}
                <div className="flex items-center space-x-1 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-slate-200'} transition-colors`}
                    title="Grid View"
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-slate-200'} transition-colors`}
                    title="List View"
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category === 'all' ? 'All Categories' : category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Price Range</label>
                    <select
                      onChange={(e) => {
                        const [min, max] = e.target.value.split('-').map(Number);
                        setPriceRange([min, max]);
                      }}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="0-1000000">All Prices</option>
                      <option value="0-10000">Under Rs 10,000</option>
                      <option value="10000-50000">Rs 10,000 - Rs 50,000</option>
                      <option value="50000-100000">Rs 50,000 - Rs 1,00,000</option>
                      <option value="100000-1000000">Above Rs 1,00,000</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <div className="text-sm text-slate-600">
                      Showing {filteredProducts.length} of {products.length} products
                    </div>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                viewMode={viewMode}
                onProductClick={handleProductClick}
                onQuickView={handleQuickView}
              />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-400 mb-4">
                <Search size={64} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No products found</h3>
              <p className="text-slate-500 mb-4">Try adjusting your filters or search terms</p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={isQuickViewOpen}
        onClose={() => {
          setIsQuickViewOpen(false);
          setQuickViewProduct(null);
        }}
      />
    </>
  );
}

export default ProductGrid;