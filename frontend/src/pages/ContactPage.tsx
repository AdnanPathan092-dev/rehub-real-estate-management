import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
    return (
        <div className="pt-20 pb-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black text-gray-900 mb-4"
                    >
                        Get In Touch
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gray-600 max-w-2xl mx-auto text-lg"
                    >
                        Have questions about a property or our services? Our team of experts is ready to assist you in finding your perfect home.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <motion.div
                            whileHover={{ x: 10 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
                        >
                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Mail className="w-7 h-7 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">Email Us</h4>
                                <p className="text-gray-500 mb-3 font-medium">Expert support delivered to your inbox.</p>
                                <a href="mailto:pathanadnan154@gmail.com" className="text-blue-600 font-black hover:underline break-all">pathanadnan154@gmail.com</a>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ x: 10 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
                        >
                            <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <MessageSquare className="w-7 h-7 text-green-600" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">WhatsApp Us</h4>
                                <p className="text-gray-500 mb-3 font-medium">Instant support at your fingertips.</p>
                                <a href="https://wa.me/919537729767" target="_blank" rel="noopener noreferrer" className="text-green-600 font-black hover:underline tracking-widest">+91 95377 29767</a>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ x: 10 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
                        >
                            <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-7 h-7 text-primary-600" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">Visit Us</h4>
                                <p className="text-gray-500 mb-3 font-medium">Come visit our premium headquarters.</p>
                                <p className="text-gray-900 font-black">123 Luxury Avenue, Penthouse Level<br />Mumbai, Maharashtra, India</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100"
                    >
                        <h3 className="text-2xl font-black text-gray-900 mb-8">Send Us a Message</h3>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-gray-900 font-bold focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-300" />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-gray-900 font-bold focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-300" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Subject</label>
                                <input type="text" placeholder="Property Inquiry" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-gray-900 font-bold focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-300" />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Your Message</label>
                                <textarea rows={4} placeholder="How can we help you?" className="w-full bg-gray-50 border-none rounded-2xl p-4 text-gray-900 font-bold focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-gray-300 resize-none"></textarea>
                            </div>
                            <button className="w-full bg-primary-900 text-white font-black uppercase tracking-widest py-5 rounded-2xl hover:bg-black transition-all shadow-lg active:scale-[0.98] flex items-center justify-center space-x-3">
                                <span>Send Message</span>
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
