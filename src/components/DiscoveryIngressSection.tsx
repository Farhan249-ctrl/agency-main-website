import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import CursorGlow from './CursorGlow';
import GravityGrid from './GravityGrid';
import { useModal } from '../App';

const DiscoveryIngressSection = () => {
  const { openModal } = useModal();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <section className="relative bg-[#050505] pt-40 pb-32 overflow-hidden" id="discovery">
      {/* Interactive Background Elements */}
      <CursorGlow />
      <GravityGrid />
      
      {/* System Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#050505] z-50 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-emerald-400 font-mono text-sm mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                SYSTEM_LOADING
              </div>
              <motion.div
                className="w-48 h-1 bg-emerald-500/20 rounded-full mx-auto overflow-hidden"
              >
                <motion.div
                  className="h-full bg-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2 }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 text-center mb-16"
      >
        {/* Brushed Aluminum Headline */}
        <h1 
          className="text-5xl md:text-7xl font-black text-white mb-6"
          style={{ 
            fontFamily: 'Geist Sans, sans-serif', 
            letterSpacing: '-0.04em',
            background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Your Revenue Leak is Running Right Now
        </h1>

        {/* Sub-header */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12" style={{ fontFamily: 'Geist Sans, sans-serif' }}>
          Every hour without automation is revenue you'll never recover. Let's fix that in 14 days.
        </p>

        {/* CTA Button with Heartbeat Pulse */}
        <motion.button
          onClick={openModal}
          className="relative px-12 py-6 bg-emerald-500 text-black font-mono font-medium text-lg rounded-full"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          animate={{
            boxShadow: [
              '0 0 0px rgba(16, 185, 129, 0)',
              '0 0 40px rgba(16, 185, 129, 0.6)',
              '0 0 0px rgba(16, 185, 129, 0)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Initialize System Audit →
        </motion.button>
      </motion.div>

      {/* System Integrity Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto px-6"
      >
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          {/* Card 1 */}
          <div className="text-center">
            <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              [ 14 DAY RAPID PILOT ]
            </div>
          </div>

          {/* Card 2 */}
          <div className="text-center">
            <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              [ 99.998% AGENT UPTIME ]
            </div>
          </div>

          {/* Card 3 */}
          <div className="text-center">
            <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              [ ZERO UPFRONT RISK ]
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default DiscoveryIngressSection;
