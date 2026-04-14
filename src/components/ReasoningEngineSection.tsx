import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const ReasoningEngineSection = () => {
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [hexRotation, setHexRotation] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  useEffect(() => {
    const rotationInterval = setInterval(() => {
      setHexRotation((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(rotationInterval);
  }, []);

  const technicalCards = [
    {
      label: "VECTOR MEMORY SYNC",
      content: "Persistent context across 14-day conversations",
      position: "left-top",
      id: "vector-memory"
    },
    {
      label: "MULTI LLM ROUTING",
      content: "Dynamically switching models for cost & latency optimization",
      position: "right-top",
      id: "multi-llm"
    },
    {
      label: "EVENT DRIVEN LOGIC",
      content: "Zero-latency triggers for incoming leads",
      position: "left-bottom",
      id: "event-driven"
    },
    {
      label: "HIPAA ENCRYPTED TUNNEL",
      content: "Secure data handling for clinical environments",
      position: "right-bottom",
      id: "hipaa-encrypted"
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative bg-[#050505] py-32 overflow-hidden"
      id="infrastructure"
    >
      {/* Section Header with Industrial Aesthetic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 mb-16 relative"
      >
        {/* The "Machine" Label */}
        <div className="text-center mb-4">
          <div className="text-[10px] font-mono text-emerald-500 tracking-widest">
            [ SYSTEM CORE REASONING ENGINE v4.2 ]
          </div>
        </div>

        {/* Bracket Effect - Vertical Lines */}
        <div className="flex items-center justify-center relative">
          {/* Left Bracket Line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-emerald-500/20" style={{ height: '200px' }} />
          
          {/* Right Bracket Line */}
          <div className="absolute right-0 top-0 bottom-0 w-px bg-emerald-500/20" style={{ height: '200px' }} />

          {/* Headline with Brushed Aluminum Gradient */}
          <h2
            className="text-6xl md:text-8xl font-black mb-4 text-center leading-[1.2] pb-2"
            style={{
              fontFamily: 'Geist Sans, sans-serif',
              letterSpacing: '-0.04em',
              background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              overflow: 'visible'
            }}
          >
            Agentic Infrastructure
          </h2>
        </div>

        {/* Sub-Header with Polish */}
        <p 
          className="text-xl text-center font-medium italic tracking-tight"
          style={{ 
            fontFamily: 'JetBrains Mono, monospace',
            color: 'rgba(16, 185, 129, 0.6)'
          }}
        >
          Beyond LLM Wrappers. This is Sovereign Logic.
        </p>
      </motion.div>

      {/* Three-Tier Vertical Layout */}
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Emerald Light Lines (Sticky Scroll Effect) */}
        <motion.div 
          className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500/0 via-emerald-500/50 to-emerald-500/0"
          style={{ 
            opacity: lineOpacity,
            transform: 'translateX(-50%)'
          }}
        />

        {/* SVG Connection Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          <defs>
            <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Input to Core Lines */}
          <motion.path
            d="M 50,200 L 400,350"
            stroke="rgba(16, 185, 129, 0.3)"
            strokeWidth="0.5"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop", ease: "linear" }}
            style={{ strokeDasharray: "10 10" }}
          />
          
          <motion.path
            d="M 750,200 L 400,350"
            stroke="rgba(16, 185, 129, 0.3)"
            strokeWidth="0.5"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop", delay: 0.5, ease: "linear" }}
            style={{ strokeDasharray: "10 10" }}
          />
          
          {/* Core to Action Lines */}
          <motion.path
            d="M 400,450 L 50,600"
            stroke="rgba(16, 185, 129, 0.3)"
            strokeWidth="0.5"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop", delay: 1, ease: "linear" }}
            style={{ strokeDasharray: "10 10" }}
          />
          
          <motion.path
            d="M 400,450 L 750,600"
            stroke="rgba(16, 185, 129, 0.3)"
            strokeWidth="0.5"
            fill="none"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop", delay: 1.5, ease: "linear" }}
            style={{ strokeDasharray: "10 10" }}
          />
        </svg>

        {/* Tier 1: Ingress */}
        <motion.div
          className="relative mb-32"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          onHoverStart={() => setHoveredTier(1)}
          onHoverEnd={() => setHoveredTier(null)}
        >
          <div className="bg-white/2 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-8 relative overflow-hidden">

            <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">
              TIER 1: INGRESS
            </div>
            <h3 
              className="text-3xl md:text-4xl font-black mb-6"
              style={{ 
                fontFamily: 'Geist Sans, sans-serif', 
                letterSpacing: '-0.05em',
                background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              The Input
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['WhatsApp', 'Voice', 'Web', 'EHR'].map((channel, i) => (
                <motion.div
                  key={channel}
                  className="bg-black/40 border border-emerald-500/20 rounded-lg p-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="text-emerald-400 font-mono text-sm">{channel}</div>
                </motion.div>
              ))}
            </div>
            <p className="text-gray-400 mt-6 font-mono text-sm">
              Multi-channel data ingestion
            </p>
          </div>
        </motion.div>

        {/* Tier 2: The Core (Agentic RAG) */}
        <motion.div
          className="relative mb-32"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          onHoverStart={() => setHoveredTier(2)}
          onHoverEnd={() => setHoveredTier(null)}
        >
          {/* Technical Evidence Cards */}
          {technicalCards.map((card, i) => (
            <motion.div
              key={card.label}
              className={`absolute ${card.position === 'left-top' ? 'left-0 top-0' : card.position === 'right-top' ? 'right-0 top-0' : card.position === 'left-bottom' ? 'left-0 bottom-0' : 'right-0 bottom-0'} bg-black/80 backdrop-blur-xl border border-emerald-500/30 rounded-lg p-4 w-64`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
              onHoverStart={() => setHoveredCard(card.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-2">
                {card.label}
              </div>
              <div className="text-gray-300 text-xs leading-tight">
                {card.content}
              </div>
            </motion.div>
          ))}

          {/* Central Node with Rotating Hex Grid */}
          <div className="relative flex items-center justify-center py-16">
            <div 
              className="relative w-80 h-80"
              style={{ 
                transform: `rotateY(${hexRotation}deg) rotateX(${hexRotation * 0.3}deg)`,
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Hex Grid Effect - Multiple Layers */}
              <div className="absolute inset-0 border-4 border-emerald-500/40 rounded-full animate-pulse" style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)' }} />
              <div className="absolute inset-4 border-3 border-emerald-500/30 rounded-full" style={{ transform: 'rotate(45deg)' }} />
              <div className="absolute inset-8 border-2 border-emerald-500/20 rounded-full" style={{ transform: 'rotate(90deg)' }} />
              <div className="absolute inset-12 border border-emerald-500/10 rounded-full" style={{ transform: 'rotate(135deg)' }} />
              
              {/* Secondary Rotating Ring with Dashed Border */}
              <div className="absolute inset-16 border-2 border-dashed border-emerald-500/40 rounded-full" style={{ 
                animation: 'spin 10s linear infinite',
                boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'
              }} />
              
              {/* Inner Hexagon Pattern */}
              <div className="absolute inset-20 border border-emerald-500/30 rounded-lg" />
              
              {/* Central Label - Counter-rotated to stay upright */}
              <div className="absolute inset-0 flex items-center justify-center" style={{ transform: `rotateY(${-hexRotation}deg)` }}>
                <div className="text-center">
                  <div className="text-3xl font-black text-emerald-500" style={{ fontFamily: 'Geist Sans, sans-serif' }}>
                    Agentic RAG
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tier 3: Egress */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/2 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-8 relative overflow-hidden">
            <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">
              TIER 3: EGRESS
            </div>
            <h3
              className="text-3xl md:text-4xl font-black mb-6"
              style={{
                fontFamily: 'Geist Sans, sans-serif',
                letterSpacing: '-0.05em',
                background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              The Action
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                'Deep-sync into CRMs',
                'Automated appointment booking',
                'Instant recovery triggers'
              ].map((action, i) => (
                <motion.div
                  key={action}
                  className="bg-black/40 border border-emerald-500/20 rounded-lg p-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="text-emerald-400 font-mono text-sm">{action}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Custom CSS for spin animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default ReasoningEngineSection;
