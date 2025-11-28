import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Menu, X, MessageCircle, Instagram, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Cart from './Cart';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useCart();

  const socialLinks = [
    {
      icon: MessageCircle,
      href: 'https://wa.me/6287722094368',
      color: 'hover:text-green-500',
      label: 'WhatsApp'
    },
    {
      icon: Instagram,
      href: 'https://instagram.com/whity.ru1',
      color: 'hover:text-pink-500',
      label: 'Instagram'
    },
    {
      icon: Mail,
      href: 'mailto:zeffgarage@gmail.com',
      color: 'hover:text-blue-500',
      label: 'Email'
    }
  ];

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-bold text-2xl text-blue-900"
            >
              Zeff Garage
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-900 transition-colors">Home</a>
              <a href="#products" className="text-gray-700 hover:text-blue-900 transition-colors">Products</a>
              <a href="#brands" className="text-gray-700 hover:text-blue-900 transition-colors">Brands</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">Contact</a>
            </nav>

            {/* Social Links & Cart */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-gray-600 ${link.color} transition-colors`}
                    aria-label={link.label}
                  >
                    <link.icon size={20} />
                  </motion.a>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-700 hover:text-blue-900 transition-colors"
              >
                <ShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </motion.button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-gray-700"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t"
            >
              <div className="py-4 space-y-4">
                <a href="#home" className="block text-gray-700 hover:text-blue-900">Home</a>
                <a href="#products" className="block text-gray-700 hover:text-blue-900">Products</a>
                <a href="#brands" className="block text-gray-700 hover:text-blue-900">Brands</a>
                <a href="#contact" className="block text-gray-700 hover:text-blue-900">Contact</a>
                <div className="flex items-center space-x-4 pt-4 border-t">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2 }}
                      className={`text-gray-600 ${link.color} transition-colors`}
                    >
                      <link.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;