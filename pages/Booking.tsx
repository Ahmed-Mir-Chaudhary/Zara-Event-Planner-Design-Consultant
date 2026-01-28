import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Calendar, Clock, MapPin, ArrowLeft } from 'lucide-react';
import { SERVICES } from '../constants';

export const BookingPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const serviceId = searchParams.get('service');
    const service = SERVICES.find(s => s.id === serviceId);

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        notes: ''
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(3); // Success state
    };

    if (!service) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
                <button
                    onClick={() => navigate('/services')}
                    className="px-6 py-2 bg-black text-white rounded-full"
                >
                    Back to Services
                </button>
            </div>
        )
    }

    return (
        <div className="pt-28 min-h-screen bg-[#FAFAFA] pb-20">
            <div className="max-w-4xl mx-auto px-6">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-black mb-8 transition-colors"
                >
                    <ArrowLeft size={16} /> Back
                </button>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Service Summary Card */}
                    <div className="md:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-32">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Selected Service</h3>
                            <h2 className="text-2xl font-display font-bold mb-2">{service.title}</h2>
                            <p className="text-[#D4AF37] font-semibold text-xl mb-4">{service.price}</p>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                            <div className="border-t border-gray-100 pt-4 space-y-3">
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Check size={16} className="text-[#D4AF37]" />
                                    <span>professional Consultation</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Check size={16} className="text-[#D4AF37]" />
                                    <span>Custom Moodboard</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Check size={16} className="text-[#D4AF37]" />
                                    <span>Budget Planning</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Form Area */}
                    <div className="md:col-span-2">
                        {step === 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100"
                            >
                                <h2 className="text-3xl font-display font-bold mb-6">Event Details</h2>
                                <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Event Date</label>
                                            <div className="relative">
                                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <input
                                                    required
                                                    type="date"
                                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Preferred Time</label>
                                            <div className="relative">
                                                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <select
                                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 appearance-none"
                                                    onChange={e => setFormData({ ...formData, time: e.target.value })}
                                                >
                                                    <option>Morning (9AM - 12PM)</option>
                                                    <option>Afternoon (12PM - 4PM)</option>
                                                    <option>Evening (4PM - 8PM)</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Event Location / Venue</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="text"
                                                placeholder="e.g. Grand Plaza Hotel, Home, or TBD"
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button type="submit" className="w-full py-4 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#D4AF37] transition-colors shadow-lg">
                                            Continue to Contact Info
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100"
                            >
                                <h2 className="text-3xl font-display font-bold mb-6">Contact Information</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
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
                                    <textarea
                                        rows={4}
                                        placeholder="Any specific requirements or vision for your event?"
                                        className="w-full px-5 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20 resize-none"
                                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                    ></textarea>

                                    <div className="pt-4 flex gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="px-8 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 py-4 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#D4AF37] transition-colors shadow-lg"
                                        >
                                            Confirm Booking Request
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-white p-12 rounded-[2rem] shadow-xl border border-green-100 text-center"
                            >
                                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Check size={48} />
                                </div>
                                <h2 className="text-4xl font-display font-bold mb-4">Request Received!</h2>
                                <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                                    Thank you, {formData.name}. We have received your booking request for the <span className="text-[#1A1A1A] font-bold">{service.title}</span>.
                                    <br /><br />
                                    Our team will review your details and send a confirmation email to <span className="text-[#1A1A1A] font-bold">{formData.email}</span> within 24 hours.
                                </p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="px-10 py-4 bg-[#1A1A1A] text-white font-bold rounded-full hover:bg-[#D4AF37] transition-colors"
                                >
                                    Return Home
                                </button>
                            </motion.div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};
