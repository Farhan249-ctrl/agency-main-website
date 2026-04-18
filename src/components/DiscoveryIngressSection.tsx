import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SovereignCore from './SovereignCore';

const DiscoveryIngressSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        .sovereign-hero {
          min-height: 90vh;
          background: #000000;
          position: relative;
        }
        .sovereign-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(0, 255, 150, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .sovereign-text-glow {
          text-shadow: 0 0 30px rgba(0, 255, 150, 0.5);
        }
        .sovereign-grid {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(circle at center, black 0%, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at center, black 0%, transparent 80%);
          pointer-events: none;
        }
        @media (max-width: 1023px) {
          .sovereign-hero {
            min-height: auto;
            padding: 60px 20px;
          }
        }
      `}</style>

      <section className="relative sovereign-hero min-h-[85vh] flex items-center justify-center overflow-hidden pt-8">
        {/* Grid Pattern Background */}
        <div className="sovereign-grid" />

        {/* Radial Gradient Background */}
        <div
          className="sovereign-glow"
          style={{
            right: '10%',
            top: '50%',
            transform: 'translateY(-50%)'
          }}
        />

        {/* Grid Container */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left Column - Glassmorphism Card */}
          <motion.div
            className="flex flex-col gap-6 lg:gap-8 p-10 lg:py-12 lg:px-10 rounded-2xl"
            style={{
              background: 'rgba(17, 17, 17, 0.8)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
              borderRight: '1px solid rgba(255, 255, 255, 0.05)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
            }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* H1 Headline */}
            <motion.h1
              className="font-black text-white leading-[1.15] tracking-tighter"
              style={{ 
                fontFamily: 'Geist Sans, sans-serif',
                fontSize: 'clamp(2rem, 5vw, 3.75rem)'
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Deploy Agentic{' '}
              <span className="text-[#00FF96] sovereign-text-glow">
                Sovereignty
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              className="text-lg md:text-xl text-gray-400 leading-relaxed"
              style={{ fontFamily: 'Geist Sans, sans-serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Eliminate Revenue Leaks in Clinics, Real Estate, and D2C through Autonomous Engineering.
            </motion.p>

            {/* Body Text */}
            <motion.p
              className="text-base md:text-lg text-gray-500 leading-relaxed"
              style={{ fontFamily: 'Geist Sans, sans-serif' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              We build digital team members that reason, act, and scale. Recover ₹30,000–₹1,00,000 in leaked monthly revenue with a 14-Day Rapid Deployment Pilot.
            </motion.p>

            {/* CTA Button */}
            <motion.button
              onClick={() => window.open('https://calendly.com/farhanshaik44000/30min', '_blank')}
              className="relative px-8 py-4 bg-[#22C55E] text-black font-semibold text-lg rounded-2xl transition-all hover:-translate-y-1 hover:scale-105 w-full md:w-auto"
              style={{
                fontFamily: 'Geist Sans, sans-serif',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)'
              }}
              whileHover={{
                boxShadow: '0 0 30px rgba(34, 197, 94, 0.6)'
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              aria-label="Initiate Discovery Audit"
            >
              Initiate Discovery Audit
            </motion.button>
          </motion.div>

          {/* Right Column - 3D Agentic RAG Cube */}
          <motion.div
            className="relative w-full h-[400px] lg:h-[500px] flex items-center justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Enhanced Green Radial Gradient Behind Cube */}
            <div
              className="absolute w-[500px] h-[500px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, transparent 70%)',
                filter: 'blur(120px)',
                pointerEvents: 'none'
              }}
            />
            <SovereignCore />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default DiscoveryIngressSection;
