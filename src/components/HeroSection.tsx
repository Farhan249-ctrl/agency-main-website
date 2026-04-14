import { useState, useEffect, useRef } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import { Play, Terminal } from "lucide-react";
import { useModal } from '../App';
import CursorGlow from './CursorGlow';
import GravityGrid from './GravityGrid';

const HeroSection = () => {
  const { openModal } = useModal();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentIngressIndex, setCurrentIngressIndex] = useState(0);
  const [currentReasoningIndex, setCurrentReasoningIndex] = useState(0);
  const [metadataOpacity, setMetadataOpacity] = useState(0.2);
  const [activePulseCard, setActivePulseCard] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [5, -5]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-5, 5]), { stiffness: 100, damping: 30 });
  
  // Subtle tilt on hover - limited to +/- 5deg
  const hoverRotateY = useSpring(useTransform(mouseX, [-100, 100], [-5, 5]), { stiffness: 100, damping: 30 });

  // Mouse tracking for interactive grid and parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
        mouseX.set(e.clientX - rect.left - centerX);
        mouseY.set(e.clientY - rect.top - centerY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);


  // Ingress logs data
  const ingressLogs = [
    '[22:14:02] INBOUND: WhatsApp Patient Inquiry',
    '[22:14:05] DATA SCRAPE: Real Estate Propensity Score: 0.89',
    '[22:14:08] CART ABANDON: D2C Recovery Sequence Initiated',
    '[22:14:11] LEAD QUALIFY: Insurance Verification Required',
    '[22:14:14] TRIAGE: Intent Classified as URGENT'
  ];

  // Reasoning logs data
  const reasoningLogs = [
    '> Intent: Urgent Triage | Action: Syncing Epic EHR | Status: RESOLVED',
    '> Intent: Property Match | Action: Schedule Viewing | Status: PROCESSING',
    '> Intent: Cart Recovery | Action: Send Recovery Offer | Status: COMPLETED',
    '> Intent: Lead Qualify | Action: Update CRM | Status: PENDING',
    '> Intent: Insurance Verify | Action: Auto-Approval | Status: SUCCESS'
  ];

  // Auto-rotate logs
  useEffect(() => {
    const ingressInterval = setInterval(() => {
      setCurrentIngressIndex((prev) => (prev + 1) % ingressLogs.length);
    }, 3000);

    const reasoningInterval = setInterval(() => {
      setCurrentReasoningIndex((prev) => (prev + 1) % reasoningLogs.length);
    }, 3500);

    return () => {
      clearInterval(ingressInterval);
      clearInterval(reasoningInterval);
    };
  }, []);

  // Diamond Asset data
  const diamondAssets = [
    { 
      id: 0, 
      title: 'Healthcare',
      content: '✓ 48 Appointments Booked Today | [+₹45,000 Saved]',
      angle: 0 
    },
    { 
      id: 1, 
      title: 'CA Firms',
      content: '✓ 12 Deadline Audits Secured | [Zero Missed Filings]',
      angle: 90 
    },
    { 
      id: 2, 
      title: 'Real Estate',
      content: '✓ 94% Lead Personalization | [+34% Engagement]',
      angle: 180 
    },
    { 
      id: 3, 
      title: 'Voice/Outbound',
      content: '✓ Agent Call Protocol | [100% Inbound Capture]',
      angle: 270 
    }
  ];

  const [orbitAngle, setOrbitAngle] = useState(0);
  const [monolithRotation, setMonolithRotation] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);
  const [activeDiamond, setActiveDiamond] = useState<number | null>(null);

  // Orbit animation
  useEffect(() => {
    const orbitInterval = setInterval(() => {
      setOrbitAngle(prev => (prev + 0.3) % 360);
    }, 16);

    return () => clearInterval(orbitInterval);
  }, []);

  // Monolith rotation (1deg/s)
  useEffect(() => {
    const rotationInterval = setInterval(() => {
      setMonolithRotation(prev => (prev + 1) % 360);
    }, 1000);

    return () => clearInterval(rotationInterval);
  }, []);

  // Emerald pulse animation - every 4 seconds
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseActive(true);
      const randomDiamond = Math.floor(Math.random() * diamondAssets.length);
      setActiveDiamond(randomDiamond);
      
      setTimeout(() => {
        setPulseActive(false);
        setActiveDiamond(null);
      }, 1000);
    }, 4000);

    return () => clearInterval(pulseInterval);
  }, []);

  // Randomized flicker animation for metadata
  useEffect(() => {
    const flickerInterval = setInterval(() => {
      setMetadataOpacity(Math.random() * 0.2 + 0.1); // Random between 10% and 30%
    }, 150);

    return () => clearInterval(flickerInterval);
  }, []);

  return (
    <>
      {/* 1. Navigation - Clean Infrastructure Partner */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-emerald-500/10">
        <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="font-display text-xl font-black tracking-tighter">
            Ori<span className="text-[#10B981] font-black drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">GEN</span> AI
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 nav-medium text-sm text-gray-400">
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#platform" className="hover:text-white transition-colors">Platform</a>
            <a href="#roi" className="hover:text-emerald-400 transition-colors">ROI Lab</a>
            <a href="#cases" className="hover:text-white transition-colors">Case Studies</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
          </div>

          {/* CTA */}
          <button
            onClick={openModal}
            className="hidden md:inline-flex items-center gap-2 bg-emerald-500 text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-emerald-400 transition-all"
          >
            Book Discovery Audit
          </button>
        </div>
      </nav>

      {/* 2. Primary Hero Shell - Dark Tech & Kinetic Depth */}
      <section 
        ref={containerRef}
        className="relative min-h-screen pt-40 pb-60 overflow-hidden bg-[#050505]"
      >
        {/* Noise Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")',
          }}
        />
        {/* Interactive Background Elements */}
        <CursorGlow />
        <GravityGrid />
        
        {/* Subtle Radial Emerald Glow Following Cursor */}
        <div 
          className="fixed w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
          style={{
            left: `${mousePosition.x - 192}px`,
            top: `${mousePosition.y - 192}px`,
          }}
        />

        <div className="container relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left: Sovereign Narrative with Glassmorphism */}
            <div className="flex-1 space-y-8">
              {/* Glass Plate for Depth */}
              <motion.div 
                className="bg-white/5 backdrop-blur-[40px] rounded-2xl p-8 border border-white/10"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-[0.2em]">
                    SOVEREIGN AUTOMATION ENGINEERING
                  </span>
                </div>

                {/* Headline - Authority Shift with Geist Polish */}
                <motion.h1 
                  className="text-6xl md:text-8xl font-black leading-[0.9] mb-6"
                  style={{ letterSpacing: '-0.07em' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <span className="text-[#FFFFFF]">Deploy Agentic</span>
                  <span className="text-[#10B981]"> Sovereignty</span>
                </motion.h1>

                {/* Sub-headline - Medical Diagnosis Feel */}
                <motion.div 
                  className="text-xl md:text-2xl font-medium text-gray-300/80 leading-relaxed mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Eliminate Revenue Leaks in Clinics, Real Estate, and D2C through Autonomous Engineering
                </motion.div>

                {/* Sharp Radial Gradient behind Sovereignty Text - 8% Opacity */}
                <div className="absolute -left-20 -top-10 w-64 h-64 bg-emerald-500/8 rounded-full blur-2xl pointer-events-none" />

                {/* Value Anchor */}
                <motion.p 
                  className="text-lg text-gray-400 leading-relaxed mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  We build digital team members that reason, act, and scale. Recover <span className="text-[#10B981] font-bold" style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4)' }}>₹30,000–₹1,00,000 in leaked monthly revenue</span> with a 14-Day Rapid Deployment Pilot
                </motion.p>

                {/* Primary CTA with Emerald Shimmer */}
                <motion.button 
                  onClick={openModal}
                  className="group relative inline-flex items-center gap-2 bg-[#10B981] text-black font-bold px-8 py-3 rounded-full hover:bg-emerald-400 transition-all overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.0 }}
                >
                  <span className="relative z-10">Initiate Discovery Audit</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-300/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                </motion.button>
              </motion.div>
            </div>

            {/* Right: Sovereign Apex Monolith */}
            <motion.div 
              className="flex-1 w-full lg:w-[120%] relative h-[650px]"
              initial={{ opacity: 0, y: 20, rotateY: 15 }}
              animate={{ opacity: 1, y: 0, rotateY: 15 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              style={{
                perspective: '1200px',
                transformStyle: 'preserve-3d',
                marginLeft: '10%'
              }}
            >
              {/* Noise Texture Overlay */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")',
                }}
              />

              {/* Moving Radial Gradient Background */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 255, 136, 0.05) 0%, transparent 50%)`,
                  transform: 'perspective(1500px) translateZ(-100px)'
                }}
              />

              {/* Central Sovereign Apex Monolith - Vertically Stacked Bento Structure */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  transformStyle: 'preserve-3d',
                  rotateY: monolithRotation
                }}
                animate={{
                  rotateY: monolithRotation + hoverRotateY.get()
                }}
              >
                {/* Emerald Pulse Ripple */}
                {pulseActive && (
                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full"
                    style={{
                      border: '2px solid rgba(16, 185, 129, 0.6)',
                      boxShadow: '0 0 60px rgba(16, 185, 129, 0.4)'
                    }}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: [1, 2, 3], opacity: [0.8, 0.4, 0] }}
                    transition={{ duration: 1 }}
                  />
                )}

                {/* Desktop: 3 Blocks */}
                <div className="hidden md:block">
                  {/* Monolith Block 1 (Top) */}
                  <motion.div
                    className="absolute w-56 h-36 bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-4"
                    style={{
                      top: '-130px',
                      left: '-112px',
                      border: '0.5px solid #10B981',
                      transform: 'translateZ(20px)',
                      transformStyle: 'preserve-3d'
                    }}
                    animate={{
                      translateY: [0, 2, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Circuit Line */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 49%, rgba(16, 185, 129, 0.3) 50%, transparent 51%)',
                        backgroundSize: '100% 2px',
                        backgroundPosition: '0 50%',
                        opacity: pulseActive ? 0.8 : 0.3
                      }}
                    />

                    {/* Label */}
                    <div 
                      className="text-[10px] text-[#10B981] mb-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace', 
                        letterSpacing: '0.3em',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ RISK MITIGATION ]
                    </div>

                    {/* Title */}
                    <motion.div 
                      className="text-[14px] font-bold text-white mb-1 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                      animate={{
                        textShadow: pulseActive ? '0 0 15px #10B981' : 'none'
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      ✓ ZERO RETAINER MODEL
                    </motion.div>

                    {/* Subtext */}
                    <div 
                      className="text-[11px] text-white/40 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      Total alignment with your ROI.
                    </div>

                    {/* Status Line */}
                    <div 
                      className="text-[9px] text-[#10B981]/30 mt-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ STATUS: OPTIMIZED | LATENCY: 0.04 MS ]
                    </div>
                  </motion.div>

                  {/* Monolith Block 2 (Middle) */}
                  <motion.div
                    className="absolute w-56 h-36 bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-4"
                    style={{
                      top: '0px',
                      left: '-112px',
                      border: '0.5px solid #10B981',
                      transform: 'translateZ(0px)',
                      transformStyle: 'preserve-3d'
                    }}
                    animate={{
                      translateY: [0, -2, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Circuit Line */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 49%, rgba(16, 185, 129, 0.3) 50%, transparent 51%)',
                        backgroundSize: '100% 2px',
                        backgroundPosition: '0 50%',
                        opacity: pulseActive ? 0.8 : 0.3
                      }}
                    />

                    {/* Label */}
                    <div 
                      className="text-[10px] text-[#10B981] mb-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace', 
                        letterSpacing: '0.3em',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ ARCHITECTURE ]
                    </div>

                    {/* Title */}
                    <motion.div 
                      className="text-[14px] font-bold text-white mb-1 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                      animate={{
                        textShadow: pulseActive ? '0 0 15px #10B981' : 'none'
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      ✓ CUSTOM AGENTIC PROTOCOL
                    </motion.div>

                    {/* Subtext */}
                    <div 
                      className="text-[11px] text-white/40 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      Independently built for your specific workflow.
                    </div>

                    {/* Status Line */}
                    <div 
                      className="text-[9px] text-[#10B981]/30 mt-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ STATUS: OPTIMIZED | LATENCY: 0.04 MS ]
                    </div>
                  </motion.div>

                  {/* Monolith Block 3 (Bottom) */}
                  <motion.div
                    className="absolute w-56 h-36 bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-4"
                    style={{
                      top: '130px',
                      left: '-112px',
                      border: '0.5px solid #10B981',
                      transform: 'translateZ(-20px)',
                      transformStyle: 'preserve-3d'
                    }}
                    animate={{
                      translateY: [0, 2, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Circuit Line */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 49%, rgba(16, 185, 129, 0.3) 50%, transparent 51%)',
                        backgroundSize: '100% 2px',
                        backgroundPosition: '0 50%',
                        opacity: pulseActive ? 0.8 : 0.3
                      }}
                    />

                    {/* Label */}
                    <div 
                      className="text-[10px] text-[#10B981] mb-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace', 
                        letterSpacing: '0.3em',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ DEPLOYMENT ]
                    </div>

                    {/* Title */}
                    <motion.div 
                      className="text-[14px] font-bold text-white mb-1 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                      animate={{
                        textShadow: pulseActive ? '0 0 15px #10B981' : 'none'
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      ✓ 14 DAY RAPID INTEGRATION
                    </motion.div>

                    {/* Subtext */}
                    <div 
                      className="text-[11px] text-white/40 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      From handshake to autonomous operation.
                    </div>

                    {/* Status Line */}
                    <div 
                      className="text-[9px] text-[#10B981]/30 mt-2"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace',
                        transform: 'translateZ(20px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ STATUS: OPTIMIZED | LATENCY: 0.04 MS ]
                    </div>
                  </motion.div>
                </div>

                {/* Mobile: 2 Blocks */}
                <div className="block md:hidden">
                  {/* Monolith Block 1 (Top) */}
                  <motion.div
                    className="absolute w-40 h-28 bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-3"
                    style={{
                      top: '-90px',
                      left: '-80px',
                      border: '0.5px solid #10B981',
                      transform: 'translateZ(10px)',
                      transformStyle: 'preserve-3d'
                    }}
                    animate={{
                      translateY: [0, 2, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Circuit Line */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 49%, rgba(16, 185, 129, 0.3) 50%, transparent 51%)',
                        backgroundSize: '100% 2px',
                        backgroundPosition: '0 50%',
                        opacity: pulseActive ? 0.8 : 0.3
                      }}
                    />

                    {/* Label */}
                    <div 
                      className="text-[9px] text-[#10B981] mb-1"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace', 
                        letterSpacing: '0.2em',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ RISK MITIGATION ]
                    </div>

                    {/* Title */}
                    <motion.div 
                      className="text-[12px] font-bold text-white mb-0.5 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                      animate={{
                        textShadow: pulseActive ? '0 0 15px #10B981' : 'none'
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      ✓ ZERO RETAINER
                    </motion.div>

                    {/* Subtext */}
                    <div 
                      className="text-[10px] text-white/40 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      Total ROI alignment
                    </div>

                    {/* Status Line */}
                    <div 
                      className="text-[8px] text-[#10B981]/30 mt-1"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ STATUS: OPTIMIZED ]
                    </div>
                  </motion.div>

                  {/* Monolith Block 2 (Bottom) */}
                  <motion.div
                    className="absolute w-40 h-28 bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-3"
                    style={{
                      top: '90px',
                      left: '-80px',
                      border: '0.5px solid #10B981',
                      transform: 'translateZ(-10px)',
                      transformStyle: 'preserve-3d'
                    }}
                    animate={{
                      translateY: [0, -2, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Circuit Line */}
                    <div 
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 49%, rgba(16, 185, 129, 0.3) 50%, transparent 51%)',
                        backgroundSize: '100% 2px',
                        backgroundPosition: '0 50%',
                        opacity: pulseActive ? 0.8 : 0.3
                      }}
                    />

                    {/* Label */}
                    <div 
                      className="text-[9px] text-[#10B981] mb-1"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace', 
                        letterSpacing: '0.2em',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ DEPLOYMENT ]
                    </div>

                    {/* Title */}
                    <motion.div 
                      className="text-[12px] font-bold text-white mb-0.5 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                      animate={{
                        textShadow: pulseActive ? '0 0 15px #10B981' : 'none'
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      ✓ 14 DAY INTEGRATION
                    </motion.div>

                    {/* Subtext */}
                    <div 
                      className="text-[10px] text-white/40 text-center"
                      style={{ 
                        fontFamily: 'Geist Sans, sans-serif',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      Rapid autonomous ops
                    </div>

                    {/* Status Line */}
                    <div 
                      className="text-[8px] text-[#10B981]/30 mt-1"
                      style={{ 
                        fontFamily: 'JetBrains Mono, monospace',
                        transform: 'translateZ(10px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      [ STATUS: OPTIMIZED ]
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Desktop: Orbiting Diamond Assets */}
              <div className="hidden md:block">
                {diamondAssets.map((diamond, index) => {
                  const angle = (diamond.angle + orbitAngle) * (Math.PI / 180);
                  const radius = 320;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const zIndex = Math.sin(angle) > 0 ? 10 : -10;
                  const opacity = Math.sin(angle) > 0 ? 1 : 0.3;
                  const isFront = Math.sin(angle) > 0;
                  const isGlowing = activeDiamond === diamond.id;

                  return (
                    <motion.div
                      key={diamond.id}
                      className="absolute w-[220px] h-32 bg-black/90 backdrop-blur-3xl rounded-lg p-4 flex flex-col justify-center"
                      style={{
                        left: '50%',
                        top: '50%',
                        zIndex,
                        opacity,
                        transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                        border: '0.5px solid rgba(16, 185, 129, 0.5)',
                        boxShadow: isGlowing ? '0 0 50px rgba(16, 185, 129, 0.8)' : (isFront ? '0 0 30px rgba(16, 185, 129, 0.3)' : 'none'),
                        backgroundColor: isGlowing ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.9)'
                      }}
                    >
                      {/* Diamond Title */}
                      <div 
                        className="text-[16px] font-semibold text-[#10B981] mb-2"
                        style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      >
                        {diamond.title}
                      </div>

                      {/* Diamond Content */}
                      <div 
                        className="text-[16px] text-white leading-snug"
                        style={{ fontFamily: 'Geist Sans, sans-serif' }}
                      >
                        {diamond.content}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile: Vertical Diamond Stacking */}
              <div className="block md:hidden absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-4">
                <div className="flex flex-col gap-3 mt-32">
                  {diamondAssets.map((diamond, index) => {
                    const isGlowing = activeDiamond === diamond.id;

                    return (
                      <motion.div
                        key={diamond.id}
                        className="w-full bg-black/90 backdrop-blur-3xl rounded-lg p-3"
                        style={{
                          border: '0.5px solid rgba(16, 185, 129, 0.5)',
                          boxShadow: isGlowing ? '0 0 30px rgba(16, 185, 129, 0.6)' : 'none',
                          backgroundColor: isGlowing ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.9)'
                        }}
                      >
                        {/* Diamond Title */}
                        <div 
                          className="text-[14px] font-semibold text-[#10B981] mb-1"
                          style={{ fontFamily: 'Geist Sans, sans-serif' }}
                        >
                          {diamond.title}
                        </div>

                        {/* Diamond Content */}
                        <div 
                          className="text-[13px] text-white leading-snug"
                          style={{ fontFamily: 'Geist Sans, sans-serif' }}
                        >
                          {diamond.content}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Operator Metadata Footer - Flicker Animation */}
        <motion.div 
          className="absolute bottom-8 w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div 
            className="text-[10px] font-mono text-white/20 tracking-[0.3em]"
            style={{ opacity: metadataOpacity, fontFamily: 'JetBrains Mono, monospace' }}
          >
            NODES ACTIVE: 14 // AVG RESPONSE: 2.7s // COMPLIANCE: HIPAA READY
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default HeroSection;
