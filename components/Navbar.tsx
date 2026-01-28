
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update styles based on route (light/dark bg handling)
  const isHomePage = location.pathname === '/';

  // Navbar should be transparent initially on home, but solid elsewhere for readability
  // Unless we want a consistent look. Let's stick to dynamic.
  const isScrolledOrNotHome = scrolled || !isHomePage;

  const textColorClass = isScrolledOrNotHome ? 'text-[#1A1A1A]' : 'text-white';
  const buttonClass = isScrolledOrNotHome
    ? 'bg-[#1A1A1A] text-white hover:bg-[#D4AF37]'
    : 'bg-white text-[#1A1A1A] hover:bg-[#D4AF37] hover:text-white';
  const navBgClass = isScrolledOrNotHome ? 'py-4 bg-white/90 backdrop-blur-md shadow-sm' : 'py-8 bg-transparent';

  const navLinks = [
    { name: 'Home', href: '/' },
    // { name: 'Events', href: '/gallery' }, // User requested to remove this from nav bar
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Shop', href: '/shop' },
    { name: 'Journal', href: '/journal' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <span className={`font-display font-medium text-xl md:text-2xl tracking-widest uppercase ${textColorClass}`}>
            ZARA'S <span className="text-[10px] md:text-[12px] block opacity-80 tracking-[0.2em] mt-1">Event Planner • Design Consultant</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            (link.name === 'Services' || link.name === 'Contact') ? (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors uppercase tracking-widest hover:text-[#D4AF37] ${textColorClass}`}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors uppercase tracking-widest hover:text-[#D4AF37] ${textColorClass}`}
              >
                {link.name}
              </Link>
            )
          ))}
          <Link to="/booking?service=s1" className={`px-6 py-2.5 text-sm font-bold rounded-full transition-colors shadow-lg ${buttonClass}`}>
            Book Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden ${textColorClass}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 overflow-hidden absolute top-full left-0 right-0 shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                (link.name === 'Services' || link.name === 'Contact') ? (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-gray-800 hover:text-[#D4AF37]"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-gray-800 hover:text-[#D4AF37]"
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <Link
                to="/booking?service=s1"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-4 bg-[#1A1A1A] text-white rounded-xl font-bold hover:bg-[#D4AF37]"
              >
                Book a Session
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
