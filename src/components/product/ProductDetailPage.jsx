import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  Minus, 
  Plus, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  Zap,
  Award,
  Clock,
  MapPin,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useCart } from '../cart/ShoppingCart';

// Product Detail Page Component
function ProductDetailPage({ productId = 1 }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  
  const { addToCart } = useCart();

  // Sample product data (in real app, this would come from API)
  const sampleProduct = {
    id: 1,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 449900,
    originalPrice: 499900,
    discount: 10,
    rating: 4.8,
    reviewCount: 1250,
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80"
    ],
    badge: "Best Seller",
    category: "Electronics",
    subcategory: "Smartphones",
    inStock: true,
    stockCount: 25,
    colors: [
      { name: 'Natural Titanium', value: '#8B8680', available: true },
      { name: 'Blue Titanium', value: '#4A5568', available: true },
      { name: 'White Titanium', value: '#F7FAFC', available: true },
      { name: 'Black Titanium', value: '#1A202C', available: false }
    ],
    sizes: [
      { name: '128GB', available: true, priceAdd: 0 },
      { name: '256GB', available: true, priceAdd: 50000 },
      { name: '512GB', available: true, priceAdd: 100000 },
      { name: '1TB', available: false, priceAdd: 150000 }
    ],
    features: [
      "A17 Pro chip with 6-core GPU",
      "ProRes video recording in 4K",
      "Action button for quick shortcuts",
      "Titanium design with textured matte glass",
      "Advanced camera system with 5x zoom",
      "All-day battery life"
    ],
    description: `Experience the most advanced iPhone ever with the iPhone 15 Pro Max. Built with aerospace-grade titanium, this flagship device combines cutting-edge technology with stunning design. The A17 Pro chip delivers unprecedented performance, while the advanced camera system captures professional-quality photos and videos.

    Key highlights include the new Action button for customizable shortcuts, USB-C connectivity, and the most durable iPhone design to date. With its 6.7-inch Super Retina XDR display and ProMotion technology, every interaction feels smooth and responsive.`,
    
    specifications: {
      'Display': '6.7-inch Super Retina XDR OLED',
      'Chip': 'A17 Pro with 6-core GPU',
      'Storage': '128GB, 256GB, 512GB, 1TB',
      'Camera': '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
      'Battery': 'Up to 29 hours video playback',
      'OS': 'iOS 17',
      'Connectivity': '5G, Wi-Fi 6E, Bluetooth 5.3',
      'Water Resistance': 'IP68',
      'Material': 'Titanium with textured matte glass back'
    },
    
    reviews: [
      {
        id: 1,
        user: "Ahmed Khan",
        rating: 5,
        date: "2024-01-15",
        title: "Outstanding Performance!",
        comment: "The iPhone 15 Pro Max is absolutely incredible. The camera quality is mind-blowing and the battery lasts all day. Worth every penny!",
        helpful: 45,
        verified: true
      },
      {
        id: 2,
        user: "Sarah Ali",
        rating: 4,
        date: "2024-01-10",
        title: "Great upgrade from iPhone 13",
        comment: "Loving the new titanium design and the Action button is really useful. Only minor complaint is the price, but quality justifies it.",
        helpful: 23,
        verified: true
      },
      {
        id: 3,
        user: "Hassan Ahmed",
        rating: 5,
        date: "2024-01-08",
        title: "Best iPhone yet!",
        comment: "The A17 Pro chip is blazing fast. Gaming performance is exceptional and the cameras are professional-grade. Highly recommended!",
        helpful: 67,
        verified: false
      }
    ],
    
    relatedProducts: [
      { id: 2, name: "iPhone 15 Pro", price: 399900, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&q=80" },
      { id: 3, name: "AirPods Pro", price: 54900, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=200&q=80" },
      { id: 4, name: "MagSafe Charger", price: 12900, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" }
    ]
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setProduct(sampleProduct);
      setSelectedColor(sampleProduct.colors[0].name);
      setSelectedSize(sampleProduct.sizes[0].name);
      setLoading(false);
    }, 1000);
  }, [productId]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, Math.min(product.stockCount, prev + change)));
  };

  const handleAddToCart = async () => {
    setAddingToCart(true);
    
    const productToAdd = {
      ...product,
      selectedSize,
      selectedColor,
      quantity
    };
    
    addToCart(productToAdd, quantity);
    
    setTimeout(() => {
      setAddingToCart(false);
    }, 800);
  };

  const getCurrentPrice = () => {
    const sizePrice = product.sizes.find(s => s.name === selectedSize)?.priceAdd || 0;
    return product.price + sizePrice;
  };

  const getOriginalPrice = () => {
    const sizePrice = product.sizes.find(s => s.name === selectedSize)?.priceAdd || 0;
    return product.originalPrice ? product.originalPrice + sizePrice : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
            <div className="space-y-4">
              <div className="aspect-square bg-slate-200 rounded-lg"></div>
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="aspect-square bg-slate-200 rounded-lg"></div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-8 bg-slate-200 rounded"></div>
              <div className="h-6 bg-slate-200 rounded w-2/3"></div>
              <div className="h-12 bg-slate-200 rounded"></div>
              <div className="h-32 bg-slate-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-slate-600">
            <li><a href="#" className="hover:text-emerald-600">Home</a></li>
            <li>/</li>
            <li><a href="#" className="hover:text-emerald-600">{product.category}</a></li>
            <li>/</li>
            <li><a href="#" className="hover:text-emerald-600">{product.subcategory}</a></li>
            <li>/</li>
            <li className="text-slate-800 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-lg">
              {product.badge && (
                <div className="absolute top-4 left-4 z-10 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <Award size={14} className="mr-1" />
                  {product.badge}
                </div>
              )}
              {product.discount > 0 && (
                <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{product.discount}%
                </div>
              )}
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-emerald-500' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div>
              <p className="text-emerald-600 font-medium mb-2">{product.brand}</p>
              <h1 className="text-3xl font-bold text-slate-800 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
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

              {/* Price */}
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-emerald-600">
                  {formatPrice(getCurrentPrice())}
                </span>
                {getOriginalPrice() && (
                  <span className="text-xl text-slate-500 line-through">
                    {formatPrice(getOriginalPrice())}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Save {product.discount}%
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-2 mb-6">
                {product.inStock ? (
                  <>
                    <Check size={20} className="text-emerald-500" />
                    <span className="text-emerald-600 font-medium">In Stock ({product.stockCount} available)</span>
                  </>
                ) : (
                  <>
                    <Clock size={20} className="text-red-500" />
                    <span className="text-red-600 font-medium">Out of Stock</span>
                  </>
                )}
              </div>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Color: <span className="font-normal">{selectedColor}</span></h3>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => color.available && setSelectedColor(color.name)}
                      disabled={!color.available}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedColor === color.name 
                          ? 'border-emerald-500 ring-2 ring-emerald-200' 
                          : 'border-slate-300'
                      } ${!color.available ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {!color.available && <span className="text-xs">×</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Storage: <span className="font-normal">{selectedSize}</span></h3>
                <div className="grid grid-cols-2 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => size.available && setSelectedSize(size.name)}
                      disabled={!size.available}
                      className={`p-3 border-2 rounded-lg text-center transition-colors ${
                        selectedSize === size.name 
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                          : size.available 
                            ? 'border-slate-300 hover:border-emerald-300' 
                            : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="font-medium">{size.name}</div>
                      {size.priceAdd > 0 && (
                        <div className="text-sm">+{formatPrice(size.priceAdd)}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="font-semibold mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-slate-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="p-3 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-3 font-medium min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="p-3 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-slate-600">
                  Total: <span className="font-semibold text-slate-800">{formatPrice(getCurrentPrice() * quantity)}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || addingToCart}
                className={`flex-1 py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                  addingToCart
                    ? 'bg-emerald-400 text-white cursor-not-allowed'
                    : product.inStock
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg transform hover:scale-105'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart size={20} />
                <span>{addingToCart ? 'Adding...' : 'Add to Cart'}</span>
              </button>
              
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  isWishlisted 
                    ? 'border-red-500 bg-red-50 text-red-500' 
                    : 'border-slate-300 hover:border-red-300 hover:text-red-500'
                }`}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
              
              <button className="p-4 border-2 border-slate-300 rounded-lg hover:border-slate-400 transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            {/* Key Features */}
            <div className="bg-slate-100 rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center">
                <Zap size={18} className="mr-2 text-emerald-500" />
                Key Features
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <Check size={14} className="text-emerald-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Features */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-slate-200">
              <div className="text-center">
                <Truck size={24} className="text-emerald-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Free Shipping</div>
                <div className="text-xs text-slate-600">On orders over Rs 2,999</div>
              </div>
              <div className="text-center">
                <RotateCcw size={24} className="text-emerald-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Easy Returns</div>
                <div className="text-xs text-slate-600">30-day return policy</div>
              </div>
              <div className="text-center">
                <Shield size={24} className="text-emerald-500 mx-auto mb-2" />
                <div className="text-sm font-medium">Warranty</div>
                <div className="text-xs text-slate-600">1 year official warranty</div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-12">
          {/* Tab Navigation */}
          <div className="border-b border-slate-200">
            <nav className="flex">
              {[
                { id: 'description', label: 'Description' },
                { id: 'specifications', label: 'Specifications' },
                { id: 'reviews', label: `Reviews (${product.reviewCount})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-emerald-500 text-emerald-600'
                      : 'border-transparent text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-slate-100 last:border-b-0">
                    <span className="font-medium text-slate-600">{key}</span>
                    <span className="text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                {/* Reviews Summary */}
                <div className="bg-slate-50 rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-slate-800 mb-2">{product.rating}</div>
                      <div className="flex items-center justify-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={20}
                            className={`${
                              i < Math.floor(product.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-slate-600">Based on {product.reviewCount} reviews</div>
                    </div>
                    
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const percentage = star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 7 : star === 2 ? 2 : 1;
                        return (
                          <div key={star} className="flex items-center space-x-2">
                            <span className="text-sm w-8">{star}★</span>
                            <div className="flex-1 bg-slate-200 rounded-full h-2">
                              <div 
                                className="bg-yellow-400 h-2 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                            <span className="text-sm text-slate-600 w-12">{percentage}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {(showAllReviews ? product.reviews : product.reviews.slice(0, 3)).map((review) => (
                    <div key={review.id} className="border-b border-slate-200 pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium">{review.user}</span>
                            {review.verified && (
                              <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                                <Check size={12} className="mr-1" />
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-slate-600">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  className={`${
                                    i < review.rating 
                                      ? 'text-yellow-400 fill-current' 
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span>•</span>
                            <span>{review.date}</span>
                          </div>
                        </div>
                      </div>
                      
                      <h4 className="font-medium mb-2">{review.title}</h4>
                      <p className="text-slate-700 mb-3">{review.comment}</p>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <button className="flex items-center space-x-1 text-slate-600 hover:text-emerald-600">
                          <ThumbsUp size={14} />
                          <span>Helpful ({review.helpful})</span>
                        </button>
                        <button className="flex items-center space-x-1 text-slate-600 hover:text-red-600">
                          <ThumbsDown size={14} />
                          <span>Report</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {product.reviews.length > 3 && (
                  <div className="text-center mt-6">
                    <button
                      onClick={() => setShowAllReviews(!showAllReviews)}
                      className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center mx-auto"
                    >
                      {showAllReviews ? (
                        <>Show Less <ChevronUp size={16} className="ml-1" /></>
                      ) : (
                        <>Show All Reviews <ChevronDown size={16} className="ml-1" /></>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.relatedProducts.map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <div className="text-lg font-bold text-emerald-600">
                      {formatPrice(relatedProduct.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;