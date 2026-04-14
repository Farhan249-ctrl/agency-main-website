import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import CursorGlow from './CursorGlow';
import GravityGrid from './GravityGrid';

const FounderManifestoSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });
  const [hasFlickered, setHasFlickered] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  useEffect(() => {
    if (isInView && !hasFlickered) {
      // Flicker effect on heading
      setHasFlickered(true);
    }
  }, [isInView, hasFlickered]);

  return (
    <motion.section 
      ref={sectionRef}
      style={{ opacity }}
      className="relative bg-[#050505] pt-[160px] pb-48 overflow-hidden" id="manifesto"
    >
      {/* Interactive Background Elements */}
      <CursorGlow />
      <GravityGrid />
      
      {/* Unified Blueprint Architecture - 12-Column Grid */}
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* SVG Blueprint/Circuit Pattern Background (3% opacity) */}
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{ opacity: 0.03 }}>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="circuit" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.5" fill="none" stroke="#10B981" strokeWidth="0.1"/>
                <line x1="1" y1="1" x2="5" y2="5" stroke="#10B981" strokeWidth="0.1"/>
                <circle cx="5" cy="5" r="0.5" fill="none" stroke="#10B981" strokeWidth="0.1"/>
                <line x1="5" y1="5" x2="9" y2="1" stroke="#10B981" strokeWidth="0.1"/>
                <circle cx="9" cy="1" r="0.5" fill="none" stroke="#10B981" strokeWidth="0.1"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#circuit)"/>
          </svg>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 relative">
          {/* Left: The Narrative (Col Span 6) - Shifted for Asymmetric Power */}
          <motion.div
            className="lg:col-span-6 relative z-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ marginLeft: '20px' }}
          >
            {/* Technical Subtitle */}
            <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">
              // SYSTEM_CORE: FOUNDER_PROTOCOL_v4
            </div>

            {/* Brushed Aluminum Heading - Overlaps Image Aura by 20px */}
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-8"
              animate={hasFlickered ? {
                opacity: [1, 0.5, 1],
                textShadow: ['0 0 0px rgba(16, 185, 129, 0)', '0 0 20px rgba(16, 185, 129, 0.8)', '0 0 0px rgba(16, 185, 129, 0)']
              } : {}}
              transition={{ duration: 0.3 }}
              style={{ 
                fontFamily: 'Geist Sans, sans-serif', 
                letterSpacing: '-0.04em',
                background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              The Architect's Manifesto
            </motion.h2>

            {/* Weaponized Copy with Blockquote Emerald Line */}
            <div className="border-l-[0.5px] border-emerald-500 pl-6">
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-6" style={{ fontFamily: 'Geist Sans, sans-serif' }}>
                We started OriGEN AI after seeing businesses spend lakhs on digital solutions that looked impressive but failed to generate real results. Most agencies were choosing aesthetics over outcomes, leaving founders with <span className="text-emerald-400 font-semibold">Zero ROI</span>.
              </p>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-6" style={{ fontFamily: 'Geist Sans, sans-serif' }}>
                We identified the gap: No one was building complete systems that actually drive leads and revenue.
              </p>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8" style={{ fontFamily: 'Geist Sans, sans-serif' }}>
                That's why we built OriGEN AI differently—every project is rooted in conversion psychology, data, and speed of execution. We don't just build systems; we automate them.
              </p>
            </div>
          </motion.div>

          {/* Right: The Terminal (Col Span 6) - Asymmetric, Open Terminal */}
          <motion.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Asymmetric Terminal with Polygon Mask */}
            <div 
              className="relative overflow-hidden"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(0, 0, 0, 0.9) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}
            >
              {/* Matrix-style Vertical Code Stream (5% opacity, Green) */}
              <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
                <div className="font-mono text-[8px] text-emerald-400 whitespace-pre leading-tight" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  {`01010101 11001010 00110011
SYSTEM_INIT: FOUNDER_PROTOCOL
LOADING_ARCHITECT_DATA...
MN_001_AUTHENTICATED
MATRIX_STREAM_ACTIVE
01010101 11001010 00110011
AUTONOMOUS_SYSTEMS_READY
RECOVERY_ENGINE_ONLINE
01010101 11001010 00110011
SOVEREIGN_MODE_ENABLED
CONVERSION_PSYCHOLOGY_LOADED
DATA_ANALYSIS_ACTIVE
01010101 11001010 00110011
SPEED_OF_EXECUTION_MAX
AUTOMATION_COMPLETE
SYSTEM_READY`}
                </div>
              </div>

              {/* Full-Color Founder Image with Radial Gradient Mask and Massive Emerald Shadow */}
              <div 
                className="relative w-full aspect-[3/4] bg-cover bg-center"
                style={{ 
                  backgroundImage: 'url(/munnaf-architect.jpeg)',
                  filter: 'none',
                  backgroundSize: 'cover',
                  maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
                  WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
                  boxShadow: '0 0 100px 50px rgba(16, 185, 129, 0.2)'
                }}
              >
                {/* High-Speed Horizontal Scanline (2px, every 5 seconds) */}
                <div 
                  className="absolute inset-x-0 h-[2px] bg-emerald-500/50 pointer-events-none"
                  style={{ animation: 'horizontalScanline 5s linear infinite' }}
                />

                {/* RECOGNITION_ACTIVE Label */}
                <div className="absolute bottom-4 left-4">
                  <div className="text-[9px] font-mono text-emerald-400/60" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    RECOGNITION_ACTIVE
                  </div>
                </div>
              </div>

              {/* Artifact Tag with Emerald Pulse */}
              <div className="absolute bottom-6 right-6">
                <motion.div 
                  className="bg-black/80 backdrop-blur-sm px-4 py-2 border border-emerald-500/40 rounded"
                  animate={{
                    boxShadow: ['0 0 0px rgba(16, 185, 129, 0)', '0 0 15px rgba(16, 185, 129, 0.5)', '0 0 0px rgba(16, 185, 129, 0)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-[10px] font-mono text-emerald-400" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    // ARCHITECT_ID: MN_001
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scanline Animations */}
      <style>{`
        @keyframes horizontalScanline {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </motion.section>
  );
};

export default FounderManifestoSection;
