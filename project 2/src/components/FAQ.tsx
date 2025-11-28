import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Apakah semua produk yang dijual original?',
      answer: 'Ya, kami hanya menjual produk original dari brand resmi seperti Pro7, AES, dan Orios. Semua produk baru dilengkapi dengan garansi resmi dari distributor.'
    },
    {
      question: 'Bagaimana kebijakan garansi untuk produk yang dibeli?',
      answer: 'Produk baru mendapat garansi resmi sesuai ketentuan masing-masing brand (umumnya 6-12 bulan). Produk bekas mendapat garansi toko selama 30 hari untuk kerusakan yang bukan disebabkan pemakaian.'
    },
    {
      question: 'Apakah ada kebijakan retur atau pengembalian barang?',
      answer: 'Ya, kami menerima retur dalam 7 hari setelah penerimaan barang dengan kondisi: barang masih dalam kondisi original, belum dipasang, dan masih dalam kemasan asli. Biaya retur ditanggung pembeli kecuali ada kesalahan dari pihak kami.'
    },
    {
      question: 'Bagaimana cara mengetahui ketersediaan stok barang?',
      answer: 'Anda dapat menghubungi kami via WhatsApp atau email untuk mengecek stok real-time. Stok website diupdate secara berkala, namun untuk memastikan ketersediaan, konfirmasi langsung lebih akurat.'
    },
    {
      question: 'Apakah tersedia layanan pemasangan?',
      answer: 'Saat ini kami fokus pada penjualan sparepart. Namun, kami dapat merekomendasikan bengkel partner terpercaya di area Anda untuk proses pemasangan.'
    },
    {
      question: 'Bagaimana cara pembayaran yang diterima?',
      answer: 'Kami menerima pembayaran via transfer bank (BCA, Mandiri, BNI), e-wallet (OVO, GoPay, DANA), dan COD untuk area tertentu. Pembayaran dapat dilakukan setelah konfirmasi pesanan via WhatsApp.'
    },
    {
      question: 'Berapa lama estimasi pengiriman?',
      answer: 'Pengiriman dalam kota: 1-2 hari kerja. Luar kota: 2-5 hari kerja tergantung lokasi. Kami menggunakan ekspedisi terpercaya seperti JNE, TIKI, dan J&T dengan tracking number.'
    },
    {
      question: 'Apakah ada konsultasi gratis untuk pemilihan produk?',
      answer: 'Ya, tim kami siap membantu konsultasi gratis untuk memilih produk yang tepat sesuai kebutuhan dan budget Anda. Hubungi kami via WhatsApp untuk konsultasi.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Pertanyaan yang sering diajukan pelanggan
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openFAQ === index ? (
                    <ChevronUp className="text-blue-600 flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-blue-600 flex-shrink-0" size={24} />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white border border-gray-200 rounded-b-lg -mt-1">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
          <div className="bg-blue-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Masih ada pertanyaan?
            </h3>
            <p className="text-gray-600 mb-6">
              Tim customer service kami siap membantu Anda 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://wa.me/6287722094368"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Chat WhatsApp
              </motion.a>
              <motion.a
                href="mailto:zeffgarage@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Kirim Email
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;