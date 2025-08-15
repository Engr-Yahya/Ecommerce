import React from 'react'
import Header from './components/layout/Header'
import HeroSection from './components/Herosection'
import ProductCard from './components/product/ProductCard'
import ProductGrid from './components/product/ProductGrid'
import ShoppingCart from './components/cart/ShoppingCart'
import Footer from './components/layout/Footer'
import ProductDetailPage from './components/product/ProductDetailPage'

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <ProductCard />
      <ProductGrid />
      <ProductDetailPage />
      <ShoppingCart />
      <Footer />
    </>
  )
}

export default App
