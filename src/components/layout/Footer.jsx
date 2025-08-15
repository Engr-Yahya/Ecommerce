import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  Shield, 
  Truck, 
  RotateCcw,
  ArrowUp
} from 'lucide-react';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-slate-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h3 className="text-xl font-semibold mb-2">Stay Updated!</h3>
              <p className="text-slate-300">Subscribe to get exclusive deals and latest updates</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-emerald-500 text-white placeholder-slate-400 w-full sm:w-80"
              />
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                ShopSphere
              </h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Your one-stop destination for quality products at amazing prices. 
              We bring you the best deals from trusted brands worldwide.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone size={18} />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail size={18} />
                <span>support@shopsphere.pk</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin size={18} />
                <span>Karachi, Pakistan</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">All Products</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Today's Deals</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Electronics</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Fashion</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Home & Living</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Books</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Sports</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Beauty & Health</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Toys & Games</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Support</h3>
            <ul className="space-y-3 mb-6">
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Track Your Order</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-slate-300 hover:text-emerald-400 transition-colors">FAQ</a></li>
            </ul>

            {/* Service Features */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <Truck size={16} className="text-emerald-400" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <RotateCcw size={16} className="text-emerald-400" />
                <span>Easy Returns</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <Shield size={16} className="text-emerald-400" />
                <span>Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods & Certifications */}
      <div className="bg-slate-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-sm font-semibold mb-2">We Accept</h4>
              <div className="flex items-center space-x-3">
                <div className="bg-white p-2 rounded">
                  <CreditCard size={20} className="text-slate-700" />
                </div>
                <span className="text-slate-300 text-sm">Visa</span>
                <span className="text-slate-300 text-sm">•</span>
                <span className="text-slate-300 text-sm">MasterCard</span>
                <span className="text-slate-300 text-sm">•</span>
                <span className="text-slate-300 text-sm">JazzCash</span>
                <span className="text-slate-300 text-sm">•</span>
                <span className="text-slate-300 text-sm">EasyPaisa</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center space-x-4 text-sm text-slate-300">
                <span className="flex items-center space-x-1">
                  <Shield size={16} className="text-emerald-400" />
                  <span>SSL Secured</span>
                </span>
                <span>•</span>
                <span>ISO Certified</span>
                <span>•</span>
                <span>Trusted Store</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-sm text-slate-400 mb-2 md:mb-0">
              © 2024 ShopSphere. All rights reserved. | 
              <a href="#" className="hover:text-emerald-400 transition-colors ml-1">Privacy Policy</a> | 
              <a href="#" className="hover:text-emerald-400 transition-colors ml-1">Terms of Service</a>
            </div>
            
            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-full transition-colors group"
              title="Back to Top"
            >
              <ArrowUp size={16} className="group-hover:transform group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;