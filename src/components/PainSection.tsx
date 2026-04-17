import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const PainSection = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [scanlinePosition, setScanlinePosition] = useState(0);

  useEffect(() => {
    const scanlineInterval = setInterval(() => {
      setScanlinePosition((prev) => (prev + 1) % 100);
    }, 50);

    return () => {
      clearInterval(scanlineInterval);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .pain-section-heading {
            word-wrap: break-word;
            overflow-wrap: anywhere;
            word-break: break-word;
          }
          .pain-card-heading {
            word-wrap: break-word;
            overflow-wrap: anywhere;
            word-break: break-word;
          }
          .pain-grid-container {
            display: flex;
            flex-direction: column;
            width: 100%;
            margin: 0 auto;
          }
          .pain-card {
            min-height: auto;
          }
        }
        @media (min-width: 1025px) {
          .pain-grid-container {
            display: grid;
            grid-template-columns: repeat(12, 1fr);
          }
        }
      `}</style>
      <section className="relative bg-[#050505] py-20 md:py-32" id="pain">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-5 md:px-6 mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-4 pain-section-heading" style={{ fontFamily: 'Geist Sans, sans-serif', letterSpacing: '-0.05em' }}>
            The Cost of Inaction
          </h2>
          <p className="text-lg md:text-[20px] font-medium text-slate-300 tracking-tight mt-6" style={{ fontFamily: 'Geist Sans, sans-serif', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
            Money you'll never see again. Not guesswork. Engineering.
          </p>
        </motion.div>


        {/* 12-Column Bento Grid */}
        <div className="max-w-7xl mx-auto px-5 md:px-6">
          <div className="grid grid-cols-12 gap-6 pain-grid-container">
          {/* Card 1: Clinics - Col Span 7 */}
          <motion.div
            className="col-span-12 md:col-span-7 bg-[#0a0a0a]/50 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-8 relative overflow-hidden pain-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            onHoverStart={() => setHoveredCard(0)}
            onHoverEnd={() => setHoveredCard(null)}
            whileHover={{
              borderColor: hoveredCard === 0 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.1)',
              boxShadow: hoveredCard === 0 ? '0 0 50px rgba(16, 185, 129, 0.2)' : '0 0 50px rgba(239, 68, 68, 0.1)',
            }}
            animate={hoveredCard === 0 ? { x: [0, -2, 2, -1, 1, 0] } : {}}
          >
            {/* Scanline Effect */}
            {hoveredCard === 0 && (
              <div 
                className="absolute inset-x-0 h-0.5 bg-emerald-500/30 pointer-events-none"
                style={{ top: `${scanlinePosition}%` }}
              />
            )}

            {/* Content */}
            <div className="relative z-10">
              <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500/80 mb-3">
                PATIENT EXPERIENCE DECAY
              </div>
              <div className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 pain-card-heading" style={{ fontFamily: 'Geist Sans, sans-serif', letterSpacing: '-0.07em' }}>
                ₹2.1M Lost to Voicemail
              </div>
              <p className="text-gray-300 leading-relaxed mb-8">
                Every missed call is a patient going to your competitor. You are paying for leads you never talk to.
              </p>

              {/* Progress Bar */}
              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500/80">
                    RECOVERY POTENTIAL
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">94%</span>
                </div>
                <div className="h-2 bg-red-500/20 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-red-500 to-emerald-500 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '94%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Real Estate - Col Span 5 */}
          <motion.div
            className="col-span-12 md:col-span-5 bg-[#0a0a0a]/50 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-8 relative overflow-hidden pain-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onHoverStart={() => setHoveredCard(1)}
            onHoverEnd={() => setHoveredCard(null)}
            whileHover={{
              borderColor: hoveredCard === 1 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.1)',
              boxShadow: hoveredCard === 1 ? '0 0 50px rgba(16, 185, 129, 0.2)' : '0 0 50px rgba(239, 68, 68, 0.1)',
            }}
            animate={hoveredCard === 1 ? { x: [0, -2, 2, -1, 1, 0] } : {}}
          >
            {/* Scanline Effect */}
            {hoveredCard === 1 && (
              <div 
                className="absolute inset-x-0 h-0.5 bg-emerald-500/30 pointer-events-none"
                style={{ top: `${scanlinePosition}%` }}
              />
            )}

            {/* Content */}
            <div className="relative z-10">
              <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500/80 mb-3">
                DATABASE STAGNATION
              </div>
              <div className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 pain-card-heading" style={{ fontFamily: 'Geist Sans, sans-serif', letterSpacing: '-0.07em' }}>
                68% Leads Ghosted
              </div>
              <p className="text-gray-300 leading-relaxed">
                If you don't respond in 5 minutes, they are gone. Your manual follow-up is too slow to win.
              </p>
            </div>
          </motion.div>

          {/* Card 3: D2C - Col Span 12 */}
          <motion.div
            className="col-span-12 bg-[#0a0a0a]/50 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-8 relative overflow-hidden pain-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onHoverStart={() => setHoveredCard(2)}
            onHoverEnd={() => setHoveredCard(null)}
            whileHover={{
              borderColor: hoveredCard === 2 ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.1)',
              boxShadow: hoveredCard === 2 ? '0 0 50px rgba(16, 185, 129, 0.2)' : '0 0 50px rgba(239, 68, 68, 0.1)',
            }}
            animate={hoveredCard === 2 ? { x: [0, -2, 2, -1, 1, 0] } : {}}
          >
            {/* Scanline Effect */}
            {hoveredCard === 2 && (
              <div 
                className="absolute inset-x-0 h-0.5 bg-emerald-500/30 pointer-events-none"
                style={{ top: `${scanlinePosition}%` }}
              />
            )}

            {/* Content */}
            <div className="relative z-10">
              <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-red-500/80 mb-3">
                REVENUE ATTRITION
              </div>
              <div className="text-2xl md:text-4xl lg:text-5xl font-black text-white mb-4 pain-card-heading" style={{ fontFamily: 'Geist Sans, sans-serif', letterSpacing: '-0.07em' }}>
                Stop Burning Ad Spend
              </div>
              <p className="text-gray-300 leading-relaxed mb-8">
                You're pouring money into ads, but 28% of your revenue is escaping through un-optimized checkouts and zero follow-up.
              </p>

              {/* Horizontal Ticker */}
              <div className="bg-black/40 rounded-lg p-4 border border-red-500/20">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <div className="text-[12px] font-mono text-red-500/80 tracking-widest">
                    MONTHLY REVENUE LOSS: ₹4.2L
                  </div>
                  <motion.div
                    className="flex-1 h-1 bg-emerald-500/20 rounded-full overflow-hidden"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.5 }}
                  >
                    <motion.div
                      className="h-full bg-emerald-500 rounded-full"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </>
  );
};

export default PainSection;
