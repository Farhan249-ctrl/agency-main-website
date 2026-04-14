import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import CursorGlow from './CursorGlow';
import GravityGrid from './GravityGrid';

// Sanitized Data Constant
const RESERVATIONS_DATA = [
  {
    id: 1,
    question: "AI PRIVACY",
    fullQuestion: "Will you use my data to train other models?",
    answer: "Absolute Zero. We use isolated context windows; your business intelligence never trains public LLMs."
  },
  {
    id: 2,
    question: "TIME COMMITMENT",
    fullQuestion: "How much of my time does this require?",
    answer: "Minimal friction. We require only 90 minutes of total sync time. Our agents handle 100% of the deployment."
  },
  {
    id: 3,
    question: "HUMAN OVERSIGHT",
    fullQuestion: "What if the AI says something wrong?",
    answer: "Confidence Thresholds. Agents only execute when >95% certain. Edge cases are triaged to you immediately."
  },
  {
    id: 4,
    question: "DATA SECURITY",
    fullQuestion: "Is my patient/customer data safe?",
    answer: "Zero-Trust architecture. AES-256 encryption and TLS 1.3 transit protocols are non-negotiable standards here."
  },
  {
    id: 5,
    question: "SYSTEM LATENCY",
    fullQuestion: "How long until I see results?",
    answer: "14-day deployment. Measurable revenue recovery typically initiates within 72 hours of system ingress."
  },
  {
    id: 6,
    question: "TECH STACK",
    fullQuestion: "Do I need to change my existing tools?",
    answer: "No. Native API integration with your existing CRM, EHR, and communication layers (WhatsApp/Voice)."
  }
];

const SovereignTruthsSection = () => {
  const [openNode, setOpenNode] = useState<number | null>(null);
  const [displayedText, setDisplayedText] = useState<{ [key: number]: string }>({});
  const typingTimeouts = useRef<{ [key: number]: NodeJS.Timeout }>({});
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const typewriterEffect = (text: string, nodeId: number) => {
    let currentIndex = 0;
    setDisplayedText(prev => ({ ...prev, [nodeId]: "" }));
    
    const typeChar = () => {
      if (currentIndex < text.length) {
        const displayText = text.substring(0, currentIndex + 1);
        setDisplayedText(prev => ({
          ...prev,
          [nodeId]: displayText
        }));
        currentIndex++;
        typingTimeouts.current[nodeId] = setTimeout(typeChar, 10);
      }
    };
    
    typeChar();
  };

  const handleNodeToggle = (nodeId: number) => {
    if (openNode === nodeId) {
      setOpenNode(null);
    } else {
      setOpenNode(nodeId);
      typewriterEffect(RESERVATIONS_DATA.find(n => n.id === nodeId)!.answer, nodeId);
    }
  };

  useEffect(() => {
    return () => {
      Object.values(typingTimeouts.current).forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  return (
    <section id="reservations" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Interactive Background Elements */}
      <CursorGlow />
      <GravityGrid />
      
      {/* Subtle Radial Emerald Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-6 text-center mb-16 relative z-10"
      >
        {/* Brushed Aluminum Header */}
        <h2 
          className="text-5xl md:text-6xl font-black mb-4"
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

        {/* Monospace Sub-header */}
        <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          [ SECURITY CLEARANCE REQUIRED // DATA SAFEGUARDS ACTIVE ]
        </div>
      </motion.div>

      {/* Briefing Nodes (Accordions) */}
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="space-y-6">
          {RESERVATIONS_DATA.map((node) => (
            <motion.div
              key={node.id}
              className="relative"
              onHoverStart={() => setHoveredNode(node.id)}
              onHoverEnd={() => setHoveredNode(null)}
            >
              <motion.div
                className="bg-[#0a0a0a]/50 backdrop-blur-xl border rounded-2xl overflow-hidden"
                animate={hoveredNode === node.id ? {
                  borderColor: 'rgba(16, 185, 129, 0.4)',
                  boxShadow: '0 0 20px rgba(16, 185, 129, 0.1)'
                } : {
                  borderColor: 'rgba(16, 185, 129, 0.1)'
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Question Header */}
                <button
                  onClick={() => handleNodeToggle(node.id)}
                  className="w-full p-6 text-left flex items-center justify-between"
                  style={{ fontFamily: 'Geist Sans, sans-serif' }}
                >
                  <div className="flex-1">
                    <motion.div
                      className="text-[10px] font-mono text-emerald-400/20 uppercase tracking-widest mb-1"
                      animate={hoveredNode === node.id ? {
                        opacity: 1,
                        color: '#10B981',
                        textShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
                      } : { opacity: 0.2 }}
                      transition={{ duration: 0.1 }}
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      [ Q: {node.question} ]
                    </motion.div>
                    <div className="text-lg text-white font-medium">
                      {node.fullQuestion}
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: openNode === node.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-6 h-6 flex items-center justify-center text-emerald-400"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.div>
                </button>

                {/* Answer (Accordion Content) */}
                <AnimatePresence>
                  {openNode === node.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 border-t border-emerald-500/10">
                        <div 
                          className="text-sm text-gray-300 leading-relaxed min-h-[60px]"
                          style={{ fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'pre-wrap' }}
                        >
                          {displayedText[node.id] || ''}
                          {openNode === node.id && (
                            <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SovereignTruthsSection;
