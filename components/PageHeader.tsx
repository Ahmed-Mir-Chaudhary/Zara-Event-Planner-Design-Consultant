// Reusable Page Header Component
import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
    title: string;
    subtitle: string;
    image?: string;
    align?: 'center' | 'left';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    image = "/assets/hero-bg.png",
    align = 'center'
}) => {
    return (
        <div className="relative h-[50vh] min-h-[400px] w-full bg-[#0a0a0a] overflow-hidden flex items-center justify-center">
            {/* Dynamic Background Image layer */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-black/50 z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover opacity-80"
                />
            </motion.div>

            {/* Content */}
            <div className={`relative z-20 max-w-7xl mx-auto px-6 w-full ${align === 'center' ? 'text-center' : 'text-left'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div>
                        <span className="inline-block text-[#D4AF37] tracking-[0.3em] text-xs md:text-sm font-bold uppercase mb-4 border-b border-[#D4AF37]/30 pb-2">
                            {title.split(" ")[0]}
                        </span>
                    </div>

                    <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-2xl">
                        {title}
                    </h1>

                    <p className={`font-light text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
                        {subtitle}
                    </p>
                </motion.div>
            </div>
        </div>
    );
};
