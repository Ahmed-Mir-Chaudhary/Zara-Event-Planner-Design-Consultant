import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Send } from 'lucide-react';
import { PHOTOS } from '../constants';

export const InquiryPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const photoId = searchParams.get('look');
    const photo = PHOTOS.find(p => p.id === photoId);

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        venue: '',
        message: photo ? `Hi, I'm interested in having a setup similar to "${photo.title}" for my event.` : ''
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2); // Success state
    };

    return (
        <div className="pt-28 min-h-screen bg-[#FAFAFA] pb-20">
            <div className="max-w-6xl mx-auto px-6">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-black mb-8 transition-colors"
                >
                    <ArrowLeft size={16} /> Back
                </button>

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* Visual Context Side */}
                    <div className="sticky top-32">
                        {photo ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100"
                            >
                                <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6 relative">
                                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-6 left-6 text-white">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">{photo.category}</p>
                                        <h2 className="text-2xl font-display font-bold">{photo.title}</h2>
                                    </div>
                                </div>
                                <p className="text-gray-500 font-light text-sm p-2">
                                    You are inquiring about this specific design. Our team will reference this look during your consultation.
                                </p>
                            </motion.div>
                        ) : (
                            <div className="bg-[#1A1A1A] text-white p-12 rounded-[2rem] text-center">
                                <h2 className="text-3xl font-display font-bold mb-4">Start Your Journey</h2>
                                <p className="text-gray-400 font-light">Tell us about your dream event, and let's craft something unique together.</p>
                            </div>
                        )}
                    </div>

                    {/* Inquiry Form */}
                    <div>
                        {step === 1 ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100"
                            >
                                <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Inquire Now</h1>
                                <p className="text-gray-400 mb-8">Please fill out the form below to check availability.</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Contact Details</label>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <input
                                                required
                                                type="text"
                                                placeholder="Full Name"
                                                className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                            <input
                                                required
                                                type="email"
                                                placeholder="Email Address"
                                                className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Event Details</label>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <input
                                                type="date"
                                                className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Venue / Location"
                                                className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                                onChange={e => setFormData({ ...formData, venue: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Your Vision</label>
                                        <textarea
                                            rows={4}
                                            placeholder="Tell us more about your event..."
                                            className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 resize-none"
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-5 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#D4AF37] transition-all shadow-lg flex items-center justify-center gap-2 group"
                                    >
                                        Send Inquiry <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white p-12 rounded-[2rem] shadow-xl border border-gray-100 text-center h-full flex flex-col items-center justify-center"
                            >
                                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
                                    <Check size={48} />
                                </div>
                                <h2 className="text-4xl font-display font-bold mb-4">Inquiry Sent</h2>
                                <p className="text-gray-500 text-lg mb-8 max-w-md">
                                    Thank you, {formData.name}. We have received your inquiry regarding <span className="text-[#1A1A1A] font-bold">{photo ? photo.title : 'your event'}</span>.
                                    <br /><br />
                                    Our design team will review your request and get back to you at {formData.email} shortly.
                                </p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="px-10 py-4 bg-[#1A1A1A] text-white font-bold rounded-full hover:bg-[#D4AF37] transition-colors"
                                >
                                    Back to Home
                                </button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
