import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, Heart, Phone, Mail, Sun, Moon } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cartCount, setCartCount] = useState(3);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <header className="bg-black dark:bg-gray-900 shadow-lg">
        {/* Top Bar - Hidden on mobile */}
        <div className="hidden md:block bg-gradient-to-r from-yellow-600 to-yellow-400 text-black py-2">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone size={14} />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail size={14} />
                <span>info@mensstore.pk</span>
              </div>
            </div>
            <div>
              <span>Free Shipping on Orders Over Rs. 3000</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-3 py-2">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button - Left side */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-md hover:bg-gray-800 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-300" />
              ) : (
                <Menu className="w-5 h-5 text-gray-300" />
              )}
            </button>

            {/* Logo - Center on mobile, Left on desktop */}
            <div className="flex items-center space-x-2 lg:flex-1">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-black font-bold text-lg lg:text-xl">M</span>
              </div>
              <h1 className="text-lg lg:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                MensStore
              </h1>
            </div>

            {/* Desktop Navigation - Hidden on mobile */}
            <nav className="hidden lg:flex items-center space-x-8 flex-1 justify-center mr-10">
              <a href="#" className="text-gray-300 hover:text-yellow-400 font-medium transition-colors duration-200">
                Home
              </a>
              <div className="relative group">
                <a href="#" className="text-gray-300 hover:text-yellow-400 font-medium transition-colors duration-200">
                  Categories
                </a>
                <div className="absolute top-full left-0 w-48 bg-black border border-yellow-600 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-2">
                    <a href="#" className="block px-4 py-2 text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200">Shirts</a>
                    <a href="#" className="block px-4 py-2 text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200">T-Shirts</a>
                    <a href="#" className="block px-4 py-2 text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200">Pants</a>
                    <a href="#" className="block px-4 py-2 text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200">Jackets</a>
                    <a href="#" className="block px-4 py-2 text-gray-300 hover:bg-yellow-600 hover:text-black transition-colors duration-200">Accessories</a>
                  </div>
                </div>
              </div>
              <a href="#" className="text-gray-300 hover:text-yellow-400 font-medium transition-colors duration-200">
                New Arrivals
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-400 font-medium transition-colors duration-200">
                Sale
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-400 font-medium transition-colors duration-200">
                About
              </a>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2 lg:space-x-4">
              {/* Search Icon - Mobile */}
              <button className="lg:hidden p-2 rounded-md hover:bg-gray-800 transition-colors duration-200">
                <Search className="w-5 h-5 text-gray-300 hover:text-yellow-400" />
              </button>

              {/* Desktop Search Bar */}
              <div className="hidden lg:flex items-center">
                <div className="relative w-64">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2 border border-yellow-600 rounded-full bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-400 transition-all duration-200"
                  />
                  <Search className="absolute left-3 top-2.5 w-5 h-5 text-yellow-400" />
                </div>
              </div>

              {/* Dark Mode Toggle - Desktop only */}
              <button
                onClick={toggleDarkMode}
                className="hidden lg:block p-2 rounded-full hover:bg-gray-800 transition-colors duration-200"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-300 hover:text-yellow-400" />
                )}
              </button>

              {/* Wishlist */}
              <button className="p-2 rounded-md hover:bg-gray-800 transition-colors duration-200 relative">
                <Heart className="w-5 h-5 text-gray-300 hover:text-yellow-400 transition-colors duration-200" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-full text-xs flex items-center justify-center font-bold shadow-lg">
                  2
                </span>
              </button>

              {/* Cart */}
              <button className="p-2 rounded-md hover:bg-gray-800 transition-colors duration-200 relative">
                <ShoppingCart className="w-5 h-5 text-gray-300 hover:text-yellow-400 transition-colors duration-200" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-full text-xs flex items-center justify-center font-bold shadow-lg">
                  {cartCount}
                </span>
              </button>

              {/* User Account - Desktop only */}
              <button className="hidden lg:block p-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
                <User className="w-5 h-5 text-gray-300 hover:text-yellow-400 transition-colors duration-200" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black border-t border-gray-700">
            <div className="px-4 py-4 space-y-3">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-yellow-600 rounded-full bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-yellow-400" />
              </div>

              {/* Navigation Links */}
              <a href="#" className="block text-gray-300 hover:text-yellow-400 font-medium py-2 transition-colors duration-200">
                Home
              </a>
              
              <div className="border-l-2 border-yellow-600 pl-4">
                <span className="block text-yellow-400 font-medium mb-2">Categories</span>
                <div className="space-y-1">
                  <a href="#" className="block text-gray-400 hover:text-yellow-400 py-1">Shirts</a>
                  <a href="#" className="block text-gray-400 hover:text-yellow-400 py-1">T-Shirts</a>
                  <a href="#" className="block text-gray-400 hover:text-yellow-400 py-1">Pants</a>
                  <a href="#" className="block text-gray-400 hover:text-yellow-400 py-1">Jackets</a>
                  <a href="#" className="block text-gray-400 hover:text-yellow-400 py-1">Accessories</a>
                </div>
              </div>
              
              <a href="#" className="block text-gray-300 hover:text-yellow-400 font-medium py-2 transition-colors duration-200">
                New Arrivals
              </a>
              <a href="#" className="block text-gray-300 hover:text-yellow-400 font-medium py-2 transition-colors duration-200">
                Sale
              </a>
              <a href="#" className="block text-gray-300 hover:text-yellow-400 font-medium py-2 transition-colors duration-200">
                About
              </a>

              {/* Mobile Dark Mode & User Account */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <button
                  onClick={toggleDarkMode}
                  className="flex items-center space-x-2 text-gray-300 hover:text-yellow-400 transition-colors duration-200"
                >
                  {isDarkMode ? (
                    <>
                      <Sun className="w-4 h-4" />
                      <span className="text-sm">Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4" />
                      <span className="text-sm">Dark Mode</span>
                    </>
                  )}
                </button>
                
                <button className="flex items-center space-x-2 text-gray-300 hover:text-yellow-400 transition-colors duration-200">
                  <User className="w-4 h-4" />
                  <span className="text-sm">Account</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Category Bar - Desktop only */}
        <div className="hidden lg:block bg-gray-900 border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex items-center justify-center space-x-8">
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Formal Shirts
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Casual Wear
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Jeans & Trousers
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Sportswear
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Winter Collection
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Accessories
              </a>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;