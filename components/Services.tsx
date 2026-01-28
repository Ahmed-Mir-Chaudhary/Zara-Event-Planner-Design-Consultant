
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SERVICES } from '../constants';
import { useNavigate } from 'react-router-dom';

export const Services: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-10 bg-[#1A1A1A] relative overflow-hidden">
      {/* ... keeping background elements ... */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#D4AF37_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 text-white">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Invest in Excellence</h2>
          <p className="text-gray-400 font-light">Tailored designs for life’s most important moments</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-[#D4AF37]/50 transition-all group flex flex-col"
            >
              <div className="mb-6">
                <h3 className="text-xl font-display font-bold text-white mb-2">{service.title}</h3>
                <p className="text-[#D4AF37] font-semibold text-lg">{service.price}</p>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">{service.description}</p>
              <button
                onClick={() => navigate(`/booking?service=${service.id}`)}
                className="w-full py-4 bg-white/10 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-all"
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
