import React, { useEffect, useState } from 'react';
import { Products } from '../components/Products';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { PageHeader } from '../components/PageHeader';

export const ShopPage: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<any>(null);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Handler to open "Product Details" mock
    const handleProductClick = (product: any) => {
        setSelectedProduct(product);
    };

    return (
        <div className="bg-[#FAFAFA] min-h-screen">
            <PageHeader
                title="Curated Shop"
                subtitle="Exclusive décor rentals and bespoke design pieces for your event."
            />

            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Re-using Products but without limit */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {PRODUCTS.map((product) => (
                        <motion.div
                            key={product.id}
                            layoutId={`product-${product.id}`}
                            onClick={() => handleProductClick(product)}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-4 relative">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full">
                                        Quick Shop
                                    </span>
                                </div>
                            </div>
                            <h3 className="font-display font-bold text-lg mb-1">{product.name}</h3>
                            <p className="text-[#D4AF37] font-medium">${product.price}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Product Detail Modal */}
            <AnimatePresence>
                {selectedProduct && !isCheckoutOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                        onClick={() => setSelectedProduct(null)}
                    >
                        <motion.div
                            layoutId={`product-${selectedProduct.id}`}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="w-full md:w-1/2 h-64 md:h-auto">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                            </div>

                            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] mb-2">In Stock</p>
                                <h2 className="text-3xl font-display font-bold mb-4">{selectedProduct.name}</h2>
                                <p className="text-2xl font-light mb-6">${selectedProduct.price}</p>
                                <p className="text-gray-500 font-light mb-8 leading-relaxed">
                                    Elevate your event with this exquisite piece. Perfect for weddings, galas, and luxury celebrations.
                                    Hand-selected by our design team for its quality and visual impact.
                                </p>

                                <div className="space-y-4">
                                    <button
                                        onClick={() => setIsCheckoutOpen(true)}
                                        className="w-full py-4 bg-[#1A1A1A] text-white rounded-full font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
                                    >
                                        Add to Quote / Checkout
                                    </button>
                                    <p className="text-center text-xs text-gray-400">Secure inquiry process. No payment required yet.</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Checkout / Quote Modal */}
            <AnimatePresence>
                {isCheckoutOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative"
                        >
                            <button
                                onClick={() => setIsCheckoutOpen(false)}
                                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={18} />
                            </button>

                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Check size={32} />
                                </div>
                                <h2 className="text-2xl font-display font-bold mb-2">Item Added to Quote</h2>
                                <p className="text-gray-500 text-sm">
                                    {selectedProduct?.name} has been added to your inquiry list.
                                </p>
                            </div>

                            <form className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="First Name" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
                                    <input type="text" placeholder="Last Name" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
                                </div>
                                <input type="email" placeholder="Email Address" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]" />
                                <input type="date" className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] text-gray-400" />
                                <textarea placeholder="Event Details or Special Requests" rows={3} className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] resize-none"></textarea>

                                <button type="button" className="w-full py-4 bg-[#1A1A1A] text-white rounded-xl font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors shadow-lg">
                                    Submit Inquiry
                                </button>
                            </form>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};
