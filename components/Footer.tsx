
import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-display font-bold text-[#1A1A1A]">ZARA'S</span>
            </Link>
            <p className="text-gray-500 font-light max-w-sm leading-relaxed">
              Luxury event design studio crafting unforgettable experiences through bespoke décor and flawless execution.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#1A1A1A] mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 font-light">
              {/* Removed Events link as requested */}
              <li><Link to="/gallery" className="hover:text-[#D4AF37] transition-colors">Gallery</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Services</Link></li>
              <li><Link to="/shop" className="hover:text-[#D4AF37] transition-colors">Shop</Link></li>
              <li><Link to="/journal" className="hover:text-[#D4AF37] transition-colors">Journal</Link></li>
              <li><Link to="/booking" className="hover:text-[#D4AF37] transition-colors">Book Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#1A1A1A] mb-6 uppercase tracking-widest text-sm">Follow the Journey</h4>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm font-light">
            © 2026 ZARA'S Event Planner. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-gray-400 uppercase tracking-widest">
            <Link to="/privacy-policy" className="hover:text-[#D4AF37]">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-[#D4AF37]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
