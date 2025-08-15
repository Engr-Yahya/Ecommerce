import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../cart/ShoppingCart'; 

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartItemsCount, setIsCartOpen } = useCart(); // Use cart context

  const handleCartClick = () => {
    setIsCartOpen(true); // Open cart sidebar
  };

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      {/* Top Bar */}
      <div className="bg-slate-800 py-2">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-slate-300">
            🎉 Free Shipping on Orders Above Rs 2,999 | Use Code: FREESHIP
          </p>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              ShopSphere
            </h1>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, brands, categories..."
                className="w-full py-3 px-4 pr-12 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-400"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-emerald-400 transition-colors">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon - Mobile Only */}
            <button className="md:hidden text-slate-300 hover:text-emerald-400 transition-colors">
              <Search size={24} />
            </button>

            {/* Wishlist */}
            <button className="relative text-slate-300 hover:text-emerald-400 transition-colors">
              <Heart size={24} />
              <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </button>

            {/* Cart - Connected to Cart Context */}
            <button 
              onClick={handleCartClick}
              className="relative text-slate-300 hover:text-emerald-400 transition-colors group"
            >
              <ShoppingCart size={24} />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {getCartItemsCount()}
                </span>
              )}
              {/* Hover tooltip */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                View Cart
              </div>
            </button>

            {/* User Account */}
            <button className="text-slate-300 hover:text-emerald-400 transition-colors">
              <User size={24} />
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-slate-300 hover:text-emerald-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full py-3 px-4 pr-12 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-white placeholder-slate-400"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-emerald-400 transition-colors">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="bg-slate-800 border-t border-slate-700">
        <div className="container mx-auto px-4">
          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block`}>
            <ul className="flex flex-col md:flex-row md:space-x-8 py-4">
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Electronics
                </a>
              </li>
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Fashion
                </a>
              </li>
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Home & Living
                </a>
              </li>
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Books
                </a>
              </li>
              <li>
                <a href="#" className="block py-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                  Sports
                </a>
              </li>
              <li className="md:ml-auto">
                <a href="#" className="block py-2 text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
                  🏷️ Today's Deals
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;