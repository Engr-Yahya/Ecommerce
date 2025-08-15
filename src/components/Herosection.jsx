import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Star, Zap, Shield, Truck } from 'lucide-react';

function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Hero slides data
  const heroSlides = [
    {
      id: 1,
      title: "Latest Tech at Unbeatable Prices",
      subtitle: "iPhone 15 Pro Now Available",
      description: "Experience the future with cutting-edge technology. Get up to 30% off on all electronics this week!",
      buttonText: "Shop Electronics",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80",
      badge: "NEW ARRIVAL",
      color: "from-blue-600 to-purple-600"
    },
    {
      id: 2,
      title: "Fashion That Speaks Your Style",
      subtitle: "Summer Collection 2024",
      description: "Discover trendy outfits that make you stand out. Premium quality at affordable prices.",
      buttonText: "Explore Fashion",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      badge: "TRENDING",
      color: "from-pink-500 to-orange-500"
    },
    {
      id: 3,
      title: "Transform Your Living Space",
      subtitle: "Home & Decor Essentials",
      description: "Beautiful furniture and decor items to make your house a perfect home. Free installation included!",
      buttonText: "Shop Home",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      badge: "BEST SELLER",
      color: "from-green-500 to-teal-500"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="relative bg-slate-900 overflow-hidden">
      {/* Main Hero Slider */}
      <div className="relative h-[600px] md:h-[700px]">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-90`}></div>
            
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            ></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
              <div className="max-w-2xl text-white">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 bg-emerald-500 rounded-full text-sm font-semibold mb-4">
                  <Zap size={16} className="mr-2" />
                  {slide.badge}
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <h2 className="text-xl md:text-2xl font-medium mb-6 text-slate-200">
                  {slide.subtitle}
                </h2>

                {/* Description */}
                <p className="text-lg mb-8 text-slate-300 leading-relaxed">
                  {slide.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center">
                    <ShoppingBag size={20} className="mr-2" />
                    {slide.buttonText}
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-emerald-500 w-8' : 'bg-white bg-opacity-50'
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Features Bar */}
      <div className="bg-slate-800 py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free Shipping */}
            <div className="flex items-center justify-center space-x-3 text-white">
              <div className="bg-emerald-500 p-3 rounded-full">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="text-slate-400 text-sm">On orders above Rs 2,999</p>
              </div>
            </div>

            {/* Secure Payment */}
            <div className="flex items-center justify-center space-x-3 text-white">
              <div className="bg-emerald-500 p-3 rounded-full">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Secure Payment</h3>
                <p className="text-slate-400 text-sm">100% protected transactions</p>
              </div>
            </div>

            {/* Quality Products */}
            <div className="flex items-center justify-center space-x-3 text-white">
              <div className="bg-emerald-500 p-3 rounded-full">
                <Star size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Quality Products</h3>
                <p className="text-slate-400 text-sm">Verified & authentic items</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;