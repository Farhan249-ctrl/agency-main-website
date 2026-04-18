import { useState } from 'react';
import { motion } from 'framer-motion';
import { industries } from '../../data/industries';
import IndustryBlock from './IndustryBlock';

const IndustriesSection = () => {
  return (
    <section id="sectors" className="relative bg-black py-32 lg:py-48 overflow-hidden">
      {/* Background Layer - Emerald Atmospheric Fog */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse 800px 600px at 50% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 70%)'
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3,
            }}
            animate={{
              y: [0, -100 - Math.random() * 100],
              opacity: [0.3, 0.1, 0.3],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Section Header */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 mb-20 lg:mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Eyebrow Tag */}
          <div className="inline-block mb-6">
            <span className="text-[10px] font-mono text-[#10B981] uppercase tracking-[0.4em]">
              Industry Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl lg:text-[52px] font-bold text-white mb-6 leading-tight tracking-tighter">
            Built for Your Industry
          </h2>

          {/* Subtext */}
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            One platform. Three industries. Zero compromises.
          </p>
        </motion.div>
      </div>

      {/* Industry Blocks */}
      <div className="relative z-10">
        {industries.map((industry, index) => (
          <IndustryBlock key={industry.id} industry={industry} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-white/80 mb-6">
            Don't see your industry? We build custom AI systems for any business.
          </p>
          <motion.button
            onClick={() => window.open('https://calendly.com/farhanshaik44000/30min', '_blank')}
            className="inline-flex items-center border border-[#10B981] text-[#10B981] bg-transparent font-medium px-8 py-3 rounded-full transition-all duration-300 hover:scale-105"
            whileHover={{
              backgroundColor: '#10B981',
              color: '#000000',
              boxShadow: '0 0 15px rgba(16,185,129,0.3)'
            }}
          >
            Talk to Us →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesSection;
