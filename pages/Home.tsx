import React, { useMemo } from 'react';
import { Hero } from '../components/Hero';
import { Portfolio } from '../components/Portfolio';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Products } from '../components/Products';
import { Blog } from '../components/Blog';
import { Contact } from '../components/Contact';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Portfolio preview />

            <About />
            <Services />
            <Products preview />
            <div className="text-center py-6 bg-[#FAFAFA]">
                <Link to="/shop">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 border border-[#1A1A1A] text-[#1A1A1A] rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                    >
                        View Full Shop
                    </motion.button>
                </Link>
            </div>
            <Blog />
            <div className="text-center py-6 bg-white">
                <Link to="/journal">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-gray-100 text-[#1A1A1A] rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#1A1A1A] hover:text-white transition-colors"
                    >
                        Read More Stories
                    </motion.button>
                </Link>
            </div>
            <Contact />
        </>
    );
};
