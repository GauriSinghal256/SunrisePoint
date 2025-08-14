import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Heart, ShoppingCart, X, Star, Sparkles } from 'lucide-react';

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCake, setSelectedCake] = useState<any>(null);

  const categories = ['All', 'Chocolate', 'Vanilla', 'Fruit', 'Special', 'Cupcakes', 'Wedding'];

  const cakes = [
    {
      id: 1,
      name: 'Dark Chocolate Truffle',
      category: 'Chocolate',
      price: 899,
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Rich dark chocolate with truffle layers and gold dust',
      rating: 4.9,
      ingredients: ['Dark Chocolate', 'Heavy Cream', 'Butter', 'Vanilla'],
      size: '1 kg'
    },
    {
      id: 2,
      name: 'Strawberry Vanilla Dream',
      category: 'Fruit',
      price: 799,
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Fresh strawberries with vanilla cream and berry compote',
      rating: 4.8,
      ingredients: ['Fresh Strawberries', 'Vanilla Cream', 'Sponge Cake'],
      size: '1 kg'
    },
    {
      id: 3,
      name: 'Rainbow Layer Cake',
      category: 'Special',
      price: 999,
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Six colorful layers of happiness with buttercream',
      rating: 4.9,
      ingredients: ['Colored Sponge', 'Buttercream', 'Food Colors'],
      size: '1.5 kg'
    },
    {
      id: 4,
      name: 'Classic Vanilla Sponge',
      category: 'Vanilla',
      price: 649,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Light and fluffy vanilla sponge with cream frosting',
      rating: 4.7,
      ingredients: ['Vanilla Extract', 'Fresh Cream', 'Eggs', 'Flour'],
      size: '1 kg'
    },
    {
      id: 5,
      name: 'Chocolate Fudge Brownie',
      category: 'Chocolate',
      price: 749,
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Dense chocolate brownie cake with fudge topping',
      rating: 4.8,
      ingredients: ['Cocoa Powder', 'Dark Chocolate', 'Walnuts'],
      size: '1 kg'
    },
    {
      id: 6,
      name: 'Mango Passion Cake',
      category: 'Fruit',
      price: 849,
      image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Tropical mango with passion fruit mousse',
      rating: 4.6,
      ingredients: ['Fresh Mango', 'Passion Fruit', 'Mousse'],
      size: '1 kg'
    },
    {
      id: 7,
      name: 'Red Velvet Supreme',
      category: 'Special',
      price: 899,
      image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Classic red velvet with cream cheese frosting',
      rating: 4.9,
      ingredients: ['Red Velvet', 'Cream Cheese', 'Cocoa'],
      size: '1 kg'
    },
    {
      id: 8,
      name: 'Chocolate Cupcakes (6 pcs)',
      category: 'Cupcakes',
      price: 399,
      image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Mini chocolate delights with buttercream swirls',
      rating: 4.5,
      ingredients: ['Chocolate', 'Buttercream', 'Sprinkles'],
      size: '6 pieces'
    },
    {
      id: 9,
      name: 'Vanilla Cupcakes (6 pcs)',
      category: 'Cupcakes',
      price: 349,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Classic vanilla cupcakes with colorful frosting',
      rating: 4.4,
      ingredients: ['Vanilla', 'Buttercream', 'Food Colors'],
      size: '6 pieces'
    },
    {
      id: 10,
      name: 'Black Forest Cake',
      category: 'Chocolate',
      price: 949,
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Chocolate cake with cherries and whipped cream',
      rating: 4.8,
      ingredients: ['Chocolate Sponge', 'Cherries', 'Whipped Cream'],
      size: '1 kg'
    },
    {
      id: 11,
      name: 'Lemon Drizzle Cake',
      category: 'Fruit',
      price: 699,
      image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Zesty lemon cake with citrus glaze',
      rating: 4.6,
      ingredients: ['Fresh Lemons', 'Lemon Zest', 'Glaze'],
      size: '1 kg'
    },
    {
      id: 12,
      name: 'Wedding Tier Cake',
      category: 'Wedding',
      price: 2499,
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Three-tier elegant wedding cake with roses',
      rating: 5.0,
      ingredients: ['Vanilla Sponge', 'Fondant', 'Sugar Roses'],
      size: '3 tiers'
    }
  ];

  const filteredCakes = cakes.filter(cake => {
    const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || cake.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8 px-4 relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-pink-300/20 to-purple-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1.2, 1, 1.2]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-orange-300/20 to-yellow-300/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-block mb-4"
          >
            <Sparkles className="h-12 w-12 text-yellow-500 mx-auto mb-2" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-purple-600 to-orange-600 bg-clip-text text-transparent animate-pulse">
            Cake Gallery
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Discover our masterpiece collection of handcrafted cakes, each a work of art
          </motion.p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between"
        >
          {/* Search Bar */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative flex-1 max-w-md"
          >
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search for cakes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-pink-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-white/80 backdrop-blur-sm shadow-lg"
            />
          </motion.div>

          {/* Category Filter */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-2"
          >
            <Filter className="text-gray-400 h-5 w-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border-2 border-pink-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-white/80 backdrop-blur-sm shadow-lg"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </motion.div>
        </motion.div>

        {/* Cakes Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredCakes.map((cake, index) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                z: 50,
                boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
              }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer border border-pink-100"
              onClick={() => setSelectedCake(cake)}
            >
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white/90 backdrop-blur-sm p-2 rounded-full mr-2"
                  >
                    <Heart className="h-5 w-5 text-pink-500" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-gradient-to-r from-pink-500 to-orange-500 text-white p-2 rounded-full"
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </motion.button>
                </motion.div>
                
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold">{cake.rating}</span>
                  </div>
                </div>

                <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-3 py-1 rounded-full">
                  <span className="text-sm font-bold">₹{cake.price}</span>
                </div>
              </div>
              
              <div className="p-6">
                <motion.h3 
                  className="text-xl font-bold mb-2 text-gray-800"
                  whileHover={{ color: "#ec4899" }}
                >
                  {cake.name}
                </motion.h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{cake.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">{cake.size}</span>
                  <motion.span
                    animate={{ 
                      scale: [1, 1.1, 1],
                      color: ["#ec4899", "#f97316", "#ec4899"]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-lg font-bold"
                  >
                    ₹{cake.price}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredCakes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            </motion.div>
            <p className="text-xl text-gray-500">No cakes found matching your criteria.</p>
          </motion.div>
        )}
      </div>

      {/* Modal for Cake Details */}
      <AnimatePresence>
        {selectedCake && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCake(null)}
          >
            <motion.div
              initial={{ scale: 0.8, rotateY: -15 }}
              animate={{ scale: 1, rotateY: 0 }}
              exit={{ scale: 0.8, rotateY: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedCake.image}
                  alt={selectedCake.name}
                  className="w-full h-64 object-cover rounded-t-3xl"
                />
                <button
                  onClick={() => setSelectedCake(null)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all duration-300"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-3xl font-bold text-gray-800">{selectedCake.name}</h2>
                  <motion.span
                    animate={{ 
                      scale: [1, 1.1, 1],
                      color: ["#ec4899", "#f97316", "#ec4899"]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-3xl font-bold"
                  >
                    ₹{selectedCake.price}
                  </motion.span>
                </div>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">{selectedCake.rating}</span>
                  </div>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600">{selectedCake.size}</span>
                  <span className="text-gray-500">•</span>
                  <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedCake.category}
                  </span>
                </div>
                
                <p className="text-gray-700 mb-6 text-lg">{selectedCake.description}</p>
                
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-800">Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCake.ingredients.map((ingredient: string, index: number) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gradient-to-r from-pink-100 to-orange-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {ingredient}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 px-6 rounded-full font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Add to Cart</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white border-2 border-pink-500 text-pink-500 py-3 px-6 rounded-full font-semibold hover:bg-pink-50 transition-all duration-300"
                  >
                    <Heart className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;