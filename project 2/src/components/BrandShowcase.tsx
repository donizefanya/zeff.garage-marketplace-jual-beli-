import React from 'react';
import { motion } from 'framer-motion';

const BrandShowcase: React.FC = () => {
  const brands = [
    {
      name: 'Pro7',
      logo: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Premium performance parts with cutting-edge technology for BMW enthusiasts.',
      specialties: ['DRL Lighting', 'Performance Wheels', 'Aero Kits']
    },
    {
      name: 'AES',
      logo: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'High-performance turbo systems and engine modifications for maximum power.',
      specialties: ['Turbo Kits', 'Engine Parts', 'Exhaust Systems']
    },
    {
      name: 'Orios',
      logo: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Affordable quality parts and accessories for everyday BMW maintenance.',
      specialties: ['Body Kits', 'Interior Parts', 'Maintenance Items']
    }
  ];

  return (
    <section id="brands" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Brand Partners
          </h2>
          <p className="text-xl text-gray-600">
            Mitra terpercaya dengan produk berkualitas tinggi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="relative mb-6">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="w-24 h-24 mx-auto rounded-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-600/80 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-white">{brand.name}</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {brand.name}
              </h3>

              <p className="text-gray-600 mb-6">
                {brand.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Specialties:</h4>
                {brand.specialties.map((specialty, idx) => (
                  <span
                    key={idx}
                    className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Partnership Excellence
            </h3>
            <p className="text-xl mb-6">
              Kami bekerja sama dengan brand terkemuka untuk memberikan kualitas terbaik
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div>
                <div className="text-3xl font-bold">5+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold">1000+</div>
                <div className="text-blue-200">Products Available</div>
              </div>
              <div>
                <div className="text-3xl font-bold">500+</div>
                <div className="text-blue-200">Happy Customers</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandShowcase;