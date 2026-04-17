import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const ReasoningEngineSection = () => {
  const [hoveredTier, setHoveredTier] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [hexRotation, setHexRotation] = useState(0);
  const [coreScale, setCoreScale] = useState(1);
  const [pathCoordinates, setPathCoordinates] = useState<{
    topLeft: { start: { x: number; y: number }; end: { x: number; y: number } };
    topRight: { start: { x: number; y: number }; end: { x: number; y: number } };
    bottomLeft: { start: { x: number; y: number }; end: { x: number; y: number } };
    bottomRight: { start: { x: number; y: number }; end: { x: number; y: number } };
  }>({
    topLeft: { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
    topRight: { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
    bottomLeft: { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
    bottomRight: { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } }
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const coreRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const breathingInterval = setInterval(() => {
      setCoreScale((prev) => prev === 1 ? 1.05 : 1);
    }, 2000);
    return () => clearInterval(breathingInterval);
  }, []);

  // Calculate path coordinates based on actual DOM elements
  const calculatePathCoordinates = () => {
    if (!containerRef.current || !svgRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const svgRect = svgRef.current.getBoundingClientRect();
    const newCoordinates = { ...pathCoordinates };
    
    // Calculate for each card
    const cardIds = ['vector-memory', 'multi-llm', 'event-driven', 'hipaa-encrypted'];
    const positionKeys = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const;
    
    cardIds.forEach((cardId, index) => {
      const card = cardRefs.current[cardId];
      const core = coreRef.current;
      
      if (card && core) {
        const cardRect = card.getBoundingClientRect();
        const coreRect = core.getBoundingClientRect();
        
        // Calculate coordinates relative to SVG (not container)
        const cardRelativeX = cardRect.left - svgRect.left;
        const cardRelativeY = cardRect.top - svgRect.top;
        const coreRelativeX = coreRect.left - svgRect.left;
        const coreRelativeY = coreRect.top - svgRect.top;
        
        // Start point: middle of inner-facing edge of card
        let startX, startY;
        if (index === 0 || index === 2) {
          // Left cards - right edge
          startX = cardRelativeX + cardRect.width;
          startY = cardRelativeY + cardRect.height / 2;
        } else {
          // Right cards - left edge
          startX = cardRelativeX;
          startY = cardRelativeY + cardRect.height / 2;
        }
        
        // End point: outer edge of core circle
        const coreCenterX = coreRelativeX + coreRect.width / 2;
        const coreCenterY = coreRelativeY + coreRect.height / 2;
        const coreRadius = coreRect.width / 2;
        
        let endX, endY;
        if (index === 0 || index === 2) {
          // Left cards - connect to left side of core
          endX = coreCenterX - coreRadius + 15;
          endY = startY < coreCenterY ? coreCenterY - coreRadius + 50 : coreCenterY + coreRadius - 50;
        } else {
          // Right cards - connect to right side of core
          endX = coreCenterX + coreRadius - 15;
          endY = startY < coreCenterY ? coreCenterY - coreRadius + 50 : coreCenterY + coreRadius - 50;
        }
        
        // Zero-gap enforcement
        newCoordinates[positionKeys[index]] = {
          start: { x: startX + 2, y: startY },
          end: { x: endX - 2, y: endY }
        };
      }
    });
    
    setPathCoordinates(newCoordinates);
  };

  // Initial calculation and ResizeObserver
  useEffect(() => {
    // Initial calculation with delay to ensure DOM is ready
    const initialTimeout = setTimeout(() => {
      calculatePathCoordinates();
    }, 300);
    
    // ResizeObserver for dynamic updates
    const resizeObserver = new ResizeObserver(() => {
      calculatePathCoordinates();
    });
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    
    // Also observe the SVG itself
    if (svgRef.current) {
      resizeObserver.observe(svgRef.current);
    }
    
    return () => {
      clearTimeout(initialTimeout);
      resizeObserver.disconnect();
    };
  }, []);


  const technicalCards = [
    {
      label: "HYPER-CONTEXTUAL MEMORY ENGINE",
      content: "Deeply persistent vector-semantic recall across 14-day conversation context windows",
      position: "left-top",
      id: "vector-memory"
    },
    {
      label: "ADAPTIVE MODEL ARBITRATION",
      content: "Cognitive model routing (Cost, Latency, & Capability) dynamic switching",
      position: "right-top",
      id: "multi-llm"
    },
    {
      label: "REACTIVE EVENT ORCHESTRATION",
      content: "Programmable, low-latency event triggers for multi-channel workflows",
      position: "left-bottom",
      id: "event-driven"
    },
    {
      label: "COMPLIANCE ASSURED ISOLATION",
      content: "Rigorous clinical data shielding with end-to-end HIPAA-compliant architecture",
      position: "right-bottom",
      id: "hipaa-encrypted"
    }
  ];

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .infrastructure-heading {
            word-wrap: break-word;
            overflow-wrap: anywhere;
            word-break: break-word;
          }
          .infrastructure-svg-overlay {
            display: none;
          }
          .infrastructure-core {
            transform: scale(0.8);
          }
          .infrastructure-tech-cards {
            display: none;
          }
          .infrastructure-tiers {
            display: flex;
            flex-direction: column;
            width: 100%;
            margin: 0 auto;
          }
        }
        @media (max-width: 600px) {
          .infrastructure-tiers {
            display: flex;
            flex-direction: column;
            gap: 2rem;
          }
          .infrastructure-tier {
            width: 100%;
            min-height: auto;
          }
        }
      `}</style>
      <section 
        ref={containerRef}
        className="relative bg-[#050505] py-20 md:py-32 overflow-hidden"
        id="infrastructure"
      >
      {/* Section Header with Industrial Aesthetic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-5 md:px-6 mb-16 relative"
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
            className="text-4xl md:text-6xl lg:text-8xl font-black mb-4 text-center leading-[1.2] pb-2 infrastructure-heading"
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
      <div className="max-w-7xl mx-auto px-5 md:px-6 relative infrastructure-tiers" style={{ overflow: 'visible' }}>
        {/* Full-Section SVG Overlay - FIRST CHILD */}
        <svg 
          className="absolute top-0 left-0 w-full h-full pointer-events-none infrastructure-svg-overlay" 
          style={{ zIndex: 5, overflow: 'visible', width: '100%' }}
          preserveAspectRatio="xMidYMid meet"
          ref={svgRef}
        >
          <defs>
            <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00FF96" stopOpacity="0" />
              <stop offset="50%" stopColor="#00FF96" stopOpacity="1" />
              <stop offset="100%" stopColor="#00FF96" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="glowPointGradient">
              <stop offset="0%" stopColor="#00FF96" stopOpacity="1" />
              <stop offset="100%" stopColor="#00FF96" stopOpacity="0" />
            </radialGradient>
            <filter id="pathGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Neural Pathways - Dynamic Coordinates */}
          {[{ key: 'topLeft', id: 'vector-memory' }, { key: 'topRight', id: 'multi-llm' }, { key: 'bottomLeft', id: 'event-driven' }, { key: 'bottomRight', id: 'hipaa-encrypted' }].map(({ key, id }, index) => {
            const coords = pathCoordinates[key as keyof typeof pathCoordinates];
            if (coords.start.x === 0 && coords.start.y === 0) return null;
            
            // Cubic Bezier control points for S-curve
            const controlPoint1X = coords.start.x + (coords.end.x - coords.start.x) * 0.3;
            const controlPoint1Y = coords.start.y;
            const controlPoint2X = coords.end.x - (coords.end.x - coords.start.x) * 0.3;
            const controlPoint2Y = coords.end.y;
            
            return (
              <g key={key}>
                {/* Base Path */}
                <motion.path
                  d={`M ${coords.start.x},${coords.start.y} C ${controlPoint1X},${controlPoint1Y} ${controlPoint2X},${controlPoint2Y} ${coords.end.x},${coords.end.y}`}
                  stroke="#00FF96"
                  strokeWidth="1.5"
                  fill="none"
                  initial={{ strokeOpacity: 0.3 }}
                  animate={{ 
                    strokeOpacity: hoveredCard === id ? 0.8 : 0.3,
                    strokeWidth: hoveredCard === id ? 2 : 1.5
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Data Pulse Animation */}
                <motion.circle
                  r="3"
                  fill="#00FF96"
                  filter="url(#pathGlow)"
                  initial={{ offsetDistance: '0%' }}
                  animate={{ offsetDistance: '100%' }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "loop", ease: "linear", delay: index * 0.75 }}
                  style={{ offsetPath: `path('M ${coords.start.x},${coords.start.y} C ${controlPoint1X},${controlPoint1Y} ${controlPoint2X},${controlPoint2Y} ${coords.end.x},${coords.end.y}')` }}
                />
              </g>
            );
          })}
        </svg>

        {/* Vertical Spine - Central Green Line */}
        <motion.div 
          className="absolute left-1/2 top-0 bottom-0 w-0.5"
          style={{ 
            background: 'linear-gradient(to bottom, transparent, #00FF96, transparent)',
            opacity: lineOpacity,
            transform: 'translateX(-50%)',
            minHeight: '100%',
            zIndex: 1
          }}
        />

        {/* Tier 1: Ingress */}
        <motion.div
          className="relative mb-32 infrastructure-tier"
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
          className="relative mb-32 infrastructure-tier"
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
              ref={(el) => (cardRefs.current[card.id] = el)}
              className={`absolute infrastructure-tech-cards ${card.position === 'left-top' ? 'left-4 top-0' : card.position === 'right-top' ? 'right-4 top-0' : card.position === 'left-bottom' ? 'left-4 bottom-0' : 'right-4 bottom-0'} bg-black/80 backdrop-blur-xl border ${hoveredCard === card.id ? 'border-emerald-400' : 'border-emerald-500/60'} rounded-lg p-4 w-64 transition-all duration-300`}
              style={{ 
                zIndex: 10,
                boxShadow: '0 0 15px rgba(0, 255, 150, 0.2)'
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
              onHoverStart={() => setHoveredCard(card.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-widest mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                {card.label}
              </div>
              <div className="text-gray-300 text-xs leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
                {card.content}
              </div>
            </motion.div>
          ))}

          {/* Central Node with Rotating Hex Grid */}
          <div className="relative flex items-center justify-center py-16" style={{ zIndex: 10 }}>
            <motion.div 
              ref={coreRef}
              className="relative w-80 h-80 infrastructure-core"
              animate={{ scale: coreScale }}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{ 
                transformStyle: 'preserve-3d',
                perspective: '1000px',
                boxShadow: '0 0 60px rgba(0, 255, 150, 0.3)',
                zIndex: 10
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
              
              {/* Central Label - Force no transform to prevent mirroring */}
              <div className="absolute inset-0 flex items-center justify-center" style={{ transform: 'none !important' }}>
                <div className="text-center">
                  <div className="text-3xl font-black text-emerald-500" style={{ fontFamily: 'Geist Sans, sans-serif', transform: 'none !important' }}>
                    Agentic RAG
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Tier 3: Egress */}
        <motion.div
          className="relative infrastructure-tier"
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
    </>
  );
};

export default ReasoningEngineSection;
