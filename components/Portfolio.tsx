import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ZoomIn, Camera, Aperture, Layers, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { PHOTOS } from '../constants';
import { Photo } from '../types';
import { Link } from 'react-router-dom';

const categories = ['All', 'Weddings', 'Corporate', 'Luxury Parties', 'Cultural Events', 'Private Celebrations', 'Destination Events'] as const;

interface PortfolioProps {
  preview?: boolean;
}

export const Portfolio: React.FC<PortfolioProps> = ({ preview = false }) => {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // If preview mode, just show 'All' and limited items
  const filteredPhotos = useMemo(() => {
    if (preview) {
      return PHOTOS.slice(0, 8); // Show top 8 items on home
    }
    return activeCategory === 'All'
      ? PHOTOS
      : PHOTOS.filter(photo => photo.category === activeCategory);
  }, [activeCategory, preview]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedPhoto) {
      const currentIndex = filteredPhotos.findIndex(p => p.id === selectedPhoto.id);
      if (currentIndex !== -1) {
        const nextIndex = (currentIndex + 1) % filteredPhotos.length;
        setSelectedPhoto(filteredPhotos[nextIndex]);
      }
    }
  }, [selectedPhoto, filteredPhotos]);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedPhoto) {
      const currentIndex = filteredPhotos.findIndex(p => p.id === selectedPhoto.id);
      if (currentIndex !== -1) {
        const prevIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setSelectedPhoto(filteredPhotos[prevIndex]);
      }
    }
  }, [selectedPhoto, filteredPhotos]);

  return (
    <section id="portfolio" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          {/* <h2 className="text-4xl md:text-5xl font-bold mb-4">Curated Events</h2>
          <p className="text-gray-400 font-light tracking-[0.4em] uppercase text-[10px]">Excellence in every detail</p> */}
        </motion.div>

        {!preview && (
          <div className="flex flex-wrap justify-center gap-4 mb-12 md:max-w-4xl md:mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-500 border ${activeCategory === cat
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-2xl scale-105'
                  : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300 hover:text-gray-600'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                onViewDetails={() => setSelectedPhoto(photo)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {preview && (
          <div className="mt-8 flex justify-center">
            <Link to="/gallery" className="px-10 py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-full hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-all shadow-lg">
              See More
            </Link>
          </div>
        )}
      </div>

      {/* Cinematic Detail Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute inset-0 bg-black/98 backdrop-blur-2xl"
            />

            {/* Navigation Controls */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-12 pointer-events-none z-50">
              <motion.button
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrev}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white backdrop-blur-md pointer-events-auto hover:bg-[#D4AF37] transition-all"
              >
                <ChevronLeft size={32} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white backdrop-blur-md pointer-events-auto hover:bg-[#D4AF37] transition-all"
              >
                <ChevronRight size={32} />
              </motion.button>
            </div>

            <motion.div
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="relative max-w-7xl w-full bg-white rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col md:flex-row h-full max-h-[85vh] z-40"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-8 right-8 z-50 w-12 h-12 bg-gray-50 hover:bg-[#D4AF37] hover:text-white rounded-full flex items-center justify-center text-gray-400 transition-all duration-300 shadow-sm"
              >
                <X size={24} />
              </button>

              <div className="md:w-3/5 bg-gray-50 relative group overflow-hidden h-[45vh] md:h-full flex items-center justify-center">
                <motion.img
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />

                {/* Background "Bloom" Glow */}
                <div className="absolute inset-0 -z-10 opacity-30 blur-[100px] pointer-events-none scale-150"
                  style={{ backgroundImage: `radial-gradient(circle, #D4AF37 0%, transparent 70%)` }} />
              </div>

              <div className="md:w-2/5 p-8 md:p-16 flex flex-col bg-white overflow-y-auto scrollbar-hide">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col h-full"
                >
                  <div className="mb-10">
                    <span className="text-[#D4AF37] font-bold text-[10px] uppercase tracking-[0.5em] mb-4 block">
                      {selectedPhoto.category}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-[#1A1A1A] mb-8 leading-[1.1]">
                      {selectedPhoto.title}
                    </h3>
                    <div className="w-12 h-1 bg-[#D4AF37] mb-10 rounded-full" />
                    <p className="text-gray-500 font-light leading-relaxed text-lg mb-12">
                      {selectedPhoto.description || "A masterclass in visual storytelling, this piece captures the delicate balance between composition and raw emotion."}
                    </p>
                  </div>

                  {/* Enhanced EXIF Grid */}
                  <div className="grid grid-cols-1 gap-5 mb-12 border-t border-b border-gray-50 py-10">
                    {selectedPhoto.metadata && (
                      <>
                        <div className="flex items-center gap-5">
                          <div className="w-11 h-11 rounded-2xl bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100">
                            <Camera size={18} />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-0.5">Camera Body</p>
                            <p className="text-sm font-semibold text-[#1A1A1A]">{selectedPhoto.metadata.camera}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-5">
                          <div className="w-11 h-11 rounded-2xl bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100">
                            <Aperture size={18} />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-0.5">Optics</p>
                            <p className="text-sm font-semibold text-[#1A1A1A]">{selectedPhoto.metadata.lens}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-5">
                          <div className="w-11 h-11 rounded-2xl bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100">
                            <Layers size={18} />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-0.5">EXIF Data</p>
                            <p className="text-sm font-semibold text-[#1A1A1A]">{selectedPhoto.metadata.settings}</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <Link
                    to={`/inquiry?look=${selectedPhoto.id}`}
                    className="mt-auto w-full py-5 bg-[#1A1A1A] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-[#D4AF37] hover:text-white transition-all shadow-xl flex items-center justify-center gap-3"
                  >
                    Inquire About This Look <Share2 size={16} />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

interface PhotoCardProps {
  photo: Photo;
  onViewDetails: () => void;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, onViewDetails }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.5 }}
    className="group relative cursor-pointer"
    onClick={onViewDetails}
  >
    <div className="aspect-[3/4] overflow-hidden rounded-[2rem] bg-gray-100 shadow-md relative">
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Top right eye icon */}
      <div className="absolute top-4 right-4 z-20">
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Eye size={18} />
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-[#D4AF37] font-bold text-[10px] uppercase tracking-[0.3em] mb-2 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
          {photo.category}
        </p>
        <h3 className="text-2xl font-display font-medium text-white mb-6 leading-tight">
          {photo.title}
        </h3>

        <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors border border-white/20 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm group-hover:bg-white/10 hover:!bg-white hover:!text-black">
          <ZoomIn size={14} /> View Details
        </button>
      </div>
    </div>
  </motion.div>
);
