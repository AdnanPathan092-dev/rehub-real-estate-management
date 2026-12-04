import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, MapPin, DollarSign, Home, ChevronLeft, ChevronRight, CheckCircle, Mail, MessageSquare, Shield, Building } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { propertyApi } from '../services/api';
import { Property, PropertyStatus } from '../types/Property';
import { useAuth } from '../contexts/AuthContext';

const HomePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<PropertyStatus | 'all'>('all');
  const [currentImage, setCurrentImage] = useState(0);

  const carouselImages = [
    {
      url: '/images/hero1.png',
      title: 'Luxury Living Defined',
      subtitle: 'Find your masterpiece home in our exclusive collection.'
    },
    {
      url: '/images/hero2.png',
      title: 'Modern Elegance',
      subtitle: 'Sleek designs and premium locations for the discerning eye.'
    },
    {
      url: '/images/hero3.png',
      title: 'Serene Escapes',
      subtitle: 'Your personal oasis awaits in our garden villa listings.'
    },
    {
      url: '/images/hero4.png',
      title: 'Skyline Luxury',
      subtitle: 'Breathtaking penthouse views in the heart of the city.'
    },
    {
      url: '/images/hero5.png',
      title: 'Coastal Paradise',
      subtitle: 'Experience the ultimate in oceanfront luxury living.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % carouselImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);


  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await propertyApi.getAllProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchTerm.trim() === '' && selectedStatus === 'all') {
      fetchProperties();
      return;
    }

    try {
      setLoading(true);
      let results: Property[] = [];

      if (searchTerm.trim() !== '') {
        results = await propertyApi.searchProperties({ keyword: searchTerm });
      } else {
        results = await propertyApi.getAllProperties();
      }

      if (selectedStatus !== 'all') {
        results = results.filter(property => property.status === selectedStatus);
      }

      setProperties(results);
    } catch (error) {
      console.error('Error searching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const featuredProperties = properties.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Carousel */}
      <div className="relative h-[90vh] overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.1 }}
              transition={{ duration: 8, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
              className="absolute inset-0"
            >
              <img
                src={carouselImages[currentImage].url}
                alt={carouselImages[currentImage].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          </motion.div>
        </AnimatePresence>

        {/* Carousel Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 z-10">
          <motion.h1
            key={`title-${currentImage}`}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight drop-shadow-2xl"
          >
            {carouselImages[currentImage].title}
          </motion.h1>
          <motion.p
            key={`subtitle-${currentImage}`}
            initial={{ opacity: 0, y: 30, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            className="text-xl md:text-2xl mb-12 max-w-2xl font-medium drop-shadow-lg"
          >
            {carouselImages[currentImage].subtitle}
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full max-w-4xl bg-white/20 backdrop-blur-xl p-3 rounded-2xl shadow-2xl border border-white/30 flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center px-4 bg-white/10 rounded-xl border border-white/20">
              <Search className="text-white/70 mr-3 w-5 h-5" />
              <input
                type="text"
                placeholder="Where is your dream home?"
                className="w-full py-4 text-white placeholder-white/60 bg-transparent outline-none font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex items-center px-4 bg-white/10 rounded-xl border border-white/20">
              <Filter className="text-white/70 mr-3 w-5 h-5" />
              <select
                className="py-4 text-white bg-transparent outline-none font-medium appearance-none cursor-pointer"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as PropertyStatus | 'all')}
              >
                <option value="all" className="bg-gray-800">All Status</option>
                <option value={PropertyStatus.FOR_SALE} className="bg-gray-800">For Sale</option>
                <option value={PropertyStatus.FOR_RENT} className="bg-gray-800">For Rent</option>
                <option value={PropertyStatus.SOLD} className="bg-gray-800">Sold</option>
                <option value={PropertyStatus.RENTED} className="bg-gray-800">Rented</option>
              </select>
            </div>

            <button
              onClick={handleSearch}
              className="bg-white text-primary-900 hover:bg-primary-50 px-10 py-4 rounded-xl font-black transition-all shadow-xl active:scale-95 flex items-center justify-center"
            >
              Search
            </button>
          </motion.div>
        </div>

        {/* Carousel Controls */}
        <button onClick={prevImage} className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 transition-all z-20">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button onClick={nextImage} className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md border border-white/20 transition-all z-20">
          <ChevronRight className="w-8 h-8" />
        </button>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
          {carouselImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className="group relative h-1.5 transition-all duration-300 overflow-hidden rounded-full"
              style={{ width: currentImage === i ? '3rem' : '1rem' }}
            >
              <div className={`absolute inset-0 bg-white/30 group-hover:bg-white/50 transition-colors`} />
              {currentImage === i && (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute inset-0 bg-white"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Admin Quick Action Bar */}
      {user?.role === 'ADMIN' && (
        <div className="bg-primary-50 py-4 border-b">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center space-x-2 text-primary-900 font-black">
              <Shield className="w-4 h-4" />
              <span>ADMIN PANEL QUICK ACCESS</span>
            </div>
            <div className="flex space-x-4">
              <a href="/admin/users" className="hover:underline font-bold">Manage Users</a>
              <a href="/admin/analytics" className="hover:underline font-bold">Analytics</a>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="text-primary-600 w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">10,000+</h3>
              <p className="text-gray-600">Properties Listed</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-6"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-primary-600 w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-600">Cities Covered</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="p-6"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-primary-600 w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">98%</h3>
              <p className="text-gray-600">Customer Satisfaction</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              Featured Properties
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Discover our handpicked selection of premium properties
            </motion.p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onClick={() => navigate(`/properties/${property.id}`)}
                />
              ))}
            </motion.div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/properties')}
              className="btn-primary inline-flex items-center"
            >
              View All Properties
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 flex items-center justify-center p-12 bg-primary-50 rounded-3xl border border-primary-100 shadow-inner"
            >
              <Building className="w-48 h-48 text-primary-200" />
            </motion.div>

            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-sm font-black text-primary-600 uppercase tracking-widest mb-3">About Our Excellence</h2>
                <h3 className="text-4xl font-black text-gray-900 mb-6 leading-tight">Redefining the Luxury Real Estate Experience</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  With over a decade of expertise, we bring you the most exclusive properties in the most coveted locations. Our mission is to provide a seamless, transparent, and premium journey for every client.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Exclusive Premium Listings',
                    'Direct Owner Interaction',
                    'Verified Property Documents',
                    'Secure Wallet Transactions',
                    'Real-time Chat Support',
                    'Expert Market Consultation'
                  ].map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-3 bg-gray-50 p-4 rounded-xl border border-gray-100"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="font-bold text-gray-700 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Get In Touch</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Have questions? Our team of experts is ready to assist you in finding your perfect home.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">Email Us</h4>
              <p className="text-gray-400 mb-4">Expert support delivered to your inbox.</p>
              <a href="mailto:pathanadnan154@gmail.com" className="text-blue-400 font-black hover:underline break-all">pathanadnan154@gmail.com</a>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-green-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">WhatsApp Us</h4>
              <p className="text-gray-400 mb-4">Instant support at your fingertips.</p>
              <a href="https://wa.me/919537729767" target="_blank" rel="noopener noreferrer" className="text-green-400 font-black hover:underline uppercase tracking-widest">Connect on WhatsApp</a>
              <p className="mt-2 text-sm font-bold text-gray-500">+91 95377 29767</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 text-center"
            >
              <div className="w-16 h-16 bg-primary-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-primary-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">Visit Us</h4>
              <p className="text-gray-400 mb-4">Our premium office is located at:</p>
              <p className="text-white font-bold">123 Luxury Avenue, Penthouse Level<br />Mumbai, Maharashtra, India</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-primary-600 rounded flex items-center justify-center font-black text-white italic">RE</div>
            <span className="text-xl font-black text-white tracking-tighter">RealEstate Hub</span>
          </div>
          <p className="text-gray-600 text-sm">© 2026 RealEstate Hub. All rights reserved. Built with excellence.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
