import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-pink-600 to-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="col-span-2 md:col-span-1"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Cake className="h-8 w-8" />
              <span className="text-2xl font-bold">Sunrise Point</span>
            </div>
            <p className="text-pink-100 mb-4">
              Creating sweet memories with every bite. Your neighborhood cake shop since 2020.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-all duration-300"
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-pink-100 hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="/gallery" className="text-pink-100 hover:text-white transition-colors duration-300">Gallery</a></li>
              <li><a href="/contact" className="text-pink-100 hover:text-white transition-colors duration-300">Contact</a></li>
              <li><a href="#" className="text-pink-100 hover:text-white transition-colors duration-300">About Us</a></li>
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-pink-100 hover:text-white transition-colors duration-300">Chocolate Cakes</a></li>
              <li><a href="#" className="text-pink-100 hover:text-white transition-colors duration-300">Fruit Cakes</a></li>
              <li><a href="#" className="text-pink-100 hover:text-white transition-colors duration-300">Special Cakes</a></li>
              <li><a href="#" className="text-pink-100 hover:text-white transition-colors duration-300">Cupcakes</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-pink-100">
              <p>123 Sweet Street</p>
              <p>Mumbai, Maharashtra</p>
              <p>+91 98765 43210</p>
              <p>info@sunrisepoint.com</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/20 mt-8 pt-8 text-center"
        >
          <p className="text-pink-100 flex items-center justify-center space-x-2">
            <span>© 2024 Sunrise Point. Made with</span>
            <Heart className="h-4 w-4 text-red-300 fill-current" />
            <span>for cake lovers</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;