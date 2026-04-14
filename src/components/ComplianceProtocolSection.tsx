import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import CursorGlow from './CursorGlow';
import GravityGrid from './GravityGrid';

const ComplianceProtocolSection = () => {
  const [openNode, setOpenNode] = useState<number | null>(null);
  const [displayedText, setDisplayedText] = useState<{ [key: number]: string }>({});
  const typingTimeouts = useRef<{ [key: number]: NodeJS.Timeout }>({});
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);

  const nodes = [
    {
      id: 1,
      question: "DATA_SECURITY",
      fullQuestion: "Is my patient/customer data safe?",
      answer: "We deploy a Zero-Trust architecture. All data flows are protected by end-to-end AES-256 encryption and TLS 1.3 transit protocols. We do not store sensitive PII; we process it for execution."
    },
    {
      id: 2,
      question: "SYSTEM_LATENCY",
      fullQuestion: "How long until I see results?",
      answer: "The rapid deployment pilot goes live in 14 days. Measurable revenue recovery typically initiates within the first 72 hours of system ingress."
    },
    {
      id: 3,
      question: "TECH_STACK",
      fullQuestion: "Do I need to change my existing tools?",
      answer: "No. Our agents are built to integrate via API with your existing CRM, EHR, and communication layers (WhatsApp, Twilio, Meta)."
    },
    {
      id: 4,
      question: "AI_PRIVACY",
      fullQuestion: "Will you use my data to train other models?",
      answer: "Absolute Zero. Your data is your intellectual property. We use 'Isolated Context' windows, meaning your business data never leaves your secure instance to train public LLMs."
    },
    {
      id: 5,
      question: "TIME_COMMITMENT",
      fullQuestion: "I'm busy. How much of my time does this require?",
      answer: "Minimal. We handle the heavy lifting. We only require a 60-minute 'Discovery Audit' and a 30-minute 'Architecture Review.' From there, our agents handle the execution."
    },
    {
      id: 6,
      question: "HUMAN_OVERSIGHT",
      fullQuestion: "What if the AI says something wrong to a client?",
      answer: "We implement 'Confidence Thresholds.' If an agent is less than 95% sure of an answer, it automatically triages the conversation to a human or logs it for manual review. You are always in control."
    }
  ];

  const toggleNode = (id: number) => {
    if (openNode === id) {
      setOpenNode(null);
      setDisplayedText((prev) => ({ ...prev, [id]: "" }));
    } else {
      setOpenNode(id);
      setDisplayedText((prev) => ({ ...prev, [id]: "" }));
      
      // Clear any existing timeout for this node
      if (typingTimeouts.current[id]) {
        clearTimeout(typingTimeouts.current[id]);
      }
      
      // Start typewriter effect
      const node = nodes.find((n) => n.id === id);
      if (node) {
        let i = 0;
        const typeChar = () => {
          if (i < node.answer.length) {
            setDisplayedText((prev) => ({
              ...prev,
              [id]: node.answer.substring(0, i + 1)
            }));
            i++;
            typingTimeouts.current[id] = setTimeout(typeChar, 10);
          }
        };
        typeChar();
      }
    }
  };

  useEffect(() => {
    return () => {
      // Clear all timeouts on unmount
      Object.values(typingTimeouts.current).forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  return (
    <motion.section 
      ref={sectionRef}
      style={{ opacity }}
      className="relative bg-[#050505] pt-[128px] pb-32 overflow-hidden" id="compliance"
    >
      {/* Interactive Background Elements */}
      <CursorGlow />
      <GravityGrid />
      
      {/* Subtle Emerald Glow Pulse (System Heartbeat) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          boxShadow: [
            'inset 0 0 0px rgba(16, 185, 129, 0)',
            'inset 0 0 100px rgba(16, 185, 129, 0.05)',
            'inset 0 0 0px rgba(16, 185, 129, 0)'
          ]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 mb-16"
      >
        {/* Sub-header */}
        <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          Everything you need to know before system ingress
        </div>

        {/* Brushed Aluminum Headline */}
        <h2 
          className="text-5xl md:text-7xl font-black text-white mb-4"
          style={{ 
            fontFamily: 'Geist Sans, sans-serif', 
            letterSpacing: '-0.04em',
            background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Common Reservations
        </h2>
      </motion.div>

      {/* Security Nodes - Vertical Accordion List */}
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        {nodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            {/* Sticky Dark Glass Container */}
            <div 
              className="bg-white/5 backdrop-blur-sm border-[0.5px] border-emerald-500/20 rounded-lg overflow-hidden"
              style={{ transition: 'all 0.3s ease' }}
            >
              {/* Question Header */}
              <button
                onClick={() => toggleNode(node.id)}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center gap-4">
                  {/* Icon: Plus rotates to Shield */}
                  <motion.div
                    animate={{ rotate: openNode === node.id ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-6 flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.div>
                  
                  <div className="text-left">
                    <motion.div 
                      className="text-[10px] font-mono text-emerald-400/20 uppercase tracking-widest mb-1" 
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      animate={hoveredNode === node.id ? {
                        opacity: 1,
                        color: '#10B981',
                        textShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
                      } : { opacity: 0.2 }}
                      transition={{ duration: 0.1 }}
                    >
                      [ Q: {node.question} ]
                    </motion.div>
                    <div className="text-lg text-white font-medium" style={{ fontFamily: 'Geist Sans, sans-serif', fontWeight: 500 }}>
                      {node.fullQuestion}
                    </div>
                  </div>
                </div>
              </button>

              {/* Answer - Typewriter Effect */}
              <AnimatePresence>
                {openNode === node.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pl-16">
                      <div 
                        className="text-gray-300 leading-relaxed"
                        style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      >
                        {displayedText[node.id] || ""}
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                          className="inline-block w-2 h-5 bg-emerald-400 ml-1"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ComplianceProtocolSection;
