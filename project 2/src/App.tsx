import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import BrandShowcase from './components/BrandShowcase';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero />
        <ProductCatalog />
        <BrandShowcase />
        <Testimonials />
        <FAQ />
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;