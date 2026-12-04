import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <div className="pt-20 pb-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80"
                            alt="About Us"
                            className="relative rounded-3xl shadow-2xl z-10 object-cover h-[600px] w-full"
                        />
                    </motion.div>

                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h2 className="text-sm font-black text-primary-600 uppercase tracking-widest mb-3">About Our Excellence</h2>
                            <h3 className="text-5xl font-black text-gray-900 mb-8 leading-tight">Redefining the Luxury Real Estate Experience</h3>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                With over a decade of expertise, we bring you the most exclusive properties in the most coveted locations. Our mission is to provide a seamless, transparent, and premium journey for every client.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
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
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center space-x-3 bg-gray-50 p-5 rounded-2xl border border-gray-100"
                                    >
                                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                                        <span className="font-bold text-gray-700">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="bg-primary-900 p-8 rounded-3xl text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-4xl font-black mb-1">10+</div>
                                        <div className="text-primary-300 text-xs font-bold uppercase tracking-widest">Years Experience</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-black mb-1">500+</div>
                                        <div className="text-primary-300 text-xs font-bold uppercase tracking-widest">Properties Sold</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-black mb-1">98%</div>
                                        <div className="text-primary-300 text-xs font-bold uppercase tracking-widest">Happy Clients</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
