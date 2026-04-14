import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useModal } from '../App';

// Industrial Slider Styling
const industrialSliderStyles = `
  .industrial-slider::-webkit-slider-thumb {
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: linear-gradient(145deg, #10B981, #0d9668);
    cursor: pointer;
    box-shadow: 0 0 12px rgba(16, 185, 129, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.3), inset 0 -1px 2px rgba(0, 0, 0, 0.3);
    border: 0.5px solid #ffffff;
    margin-top: -6px;
    transition: box-shadow 0.2s ease;
  }
  .industrial-slider::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: linear-gradient(145deg, #10B981, #0d9668);
    cursor: pointer;
    box-shadow: 0 0 12px rgba(16, 185, 129, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.3), inset 0 -1px 2px rgba(0, 0, 0, 0.3);
    border: 0.5px solid #ffffff;
    transition: box-shadow 0.2s ease;
  }
  .industrial-slider:hover::-webkit-slider-thumb {
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.7), inset 0 1px 2px rgba(255, 255, 255, 0.3), inset 0 -1px 2px rgba(0, 0, 0, 0.3);
  }
  .industrial-slider:hover::-moz-range-thumb {
    box-shadow: 0 0 20px rgba(16, 185, 129, 0.7), inset 0 1px 2px rgba(255, 255, 255, 0.3), inset 0 -1px 2px rgba(0, 0, 0, 0.3);
  }
`;

const ROILab = () => {
  const { openModal } = useModal();
  const [avgDailyLeads, setAvgDailyLeads] = useState(50);
  const [leadValue, setLeadValue] = useState(2000);
  const [currentLossRate, setCurrentLossRate] = useState(30);
  const [displayValue, setDisplayValue] = useState(0);
  const [isDragging, setIsDragging] = useState<string | null>(null);
  const [isPulsing, setIsPulsing] = useState(false);
  const [activeSlider, setActiveSlider] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 1, 0.5, 0]);

  const monthlyRecovery = Math.round(avgDailyLeads * 30 * leadValue * (currentLossRate / 100) * 0.4);
  const annualSystemValue = Math.round(monthlyRecovery * 12);
  const targetRef = useRef(monthlyRecovery);
  const annualTargetRef = useRef(annualSystemValue);

  useEffect(() => {
    targetRef.current = monthlyRecovery;
    annualTargetRef.current = annualSystemValue;
    const start = displayValue;
    const diff = monthlyRecovery - start;
    const duration = 600;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [monthlyRecovery]);

  useEffect(() => {
    if (isDragging) {
      setIsPulsing(true);
      setActiveSlider(isDragging);
      const pulseTimeout = setTimeout(() => {
        setIsPulsing(false);
        setActiveSlider(null);
      }, 100);
      return () => clearTimeout(pulseTimeout);
    }
  }, [isDragging]);

  const handleSliderChange = (value: number, setter: (val: number) => void, type: string) => {
    setter(value);
    setIsDragging(type);
    setTimeout(() => setIsDragging(null), 100);
  };

  // Generate ruler tick marks
  const generateRulerTicks = (min: number, max: number) => {
    const ticks = [];
    for (let i = min; i <= max; i += 10) {
      ticks.push(i);
    }
    return ticks;
  };

  return (
    <>
      <style>{industrialSliderStyles}</style>
      <motion.section 
        ref={sectionRef}
        style={{ opacity }}
        className="relative bg-[#050505] py-32" id="roi-lab"
      >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 mb-16 text-center pb-4 overflow-visible"
      >
        <h2 
          className="text-6xl md:text-8xl font-black mb-4 text-center leading-[1.0]"
          style={{ 
            fontFamily: 'Geist Sans, sans-serif', 
            letterSpacing: '-0.04em',
            background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          <span className="py-2 inline-block">The Logic Protocol</span>
        </h2>
        <p 
          className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          Calculate your latent revenue recovery
        </p>
      </motion.div>

      {/* High-Contrast Split Pane */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: The Variables */}
          <div className="space-y-12">
            {[
              { label: "AVG DAILY LEADS", value: avgDailyLeads, set: setAvgDailyLeads, min: 10, max: 500, unit: "" },
              { label: "LEAD VALUE (₹)", value: leadValue, set: setLeadValue, min: 500, max: 50000, unit: "₹" },
              { label: "CURRENT LOSS RATE (%)", value: currentLossRate, set: setCurrentLossRate, min: 10, max: 80, unit: "%" },
            ].map((s) => (
              <div key={s.label} className="relative">
                {/* Display Box - Slim Monospace Readout */}
                <div className="bg-black/60 border border-emerald-500/20 rounded px-3 py-1.5 mb-4 flex items-center justify-between">
                  <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest">{s.label}</div>
                  <div className="text-sm font-mono font-bold text-emerald-500" style={{ letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>
                    {s.unit === "₹" ? `₹${s.value.toLocaleString()}` : `${s.value}${s.unit}`}
                  </div>
                </div>

                {/* Slider with Ruler Scale */}
                <div className="relative">
                  {/* Data Beam (Active Slider) */}
                  {activeSlider === s.label && (
                    <motion.div
                      className="absolute top-1/2 left-0 right-0 h-0.5 bg-emerald-500/40 pointer-events-none z-10"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  )}

                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    value={s.value}
                    onChange={(e) => handleSliderChange(Number(e.target.value), s.set, s.label)}
                    className={`w-full h-1 bg-[#0a0a0a] rounded-full appearance-none cursor-pointer ${
                      isDragging === s.label ? 'scale-105 ring-4 ring-emerald-500/20' : ''
                    } transition-transform industrial-slider`}
                    style={{
                      background: 'linear-gradient(to right, #10B981 0%, #10B981 ' + ((s.value - s.min) / (s.max - s.min) * 100) + '%, #1a1a1a ' + ((s.value - s.min) / (s.max - s.min) * 100) + '%, #1a1a1a 100%)',
                      boxShadow: isDragging === s.label ? '0 0 30px rgba(16, 185, 129, 0.6)' : 'none'
                    }}
                  />

                  {/* Ruler Scale - Centered under track */}
                  <div className="absolute -bottom-5 left-0 right-0 h-2">
                    {generateRulerTicks(s.min, Math.min(s.min + 50, s.max)).map((tick) => (
                      <div
                        key={tick}
                        className="absolute w-px h-2 bg-emerald-500/20"
                        style={{
                          left: `${((tick - s.min) / (s.max - s.min)) * 100}%`
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Right: The Outcome Ledger */}
          <motion.div
            className="bg-gradient-to-br from-white/5 to-transparent backdrop-blur-[40px] border border-emerald-500/20 rounded-2xl p-12 pb-16 text-center relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* MONTHLY RECOVERY ESTIMATE */}
            <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-6">
              MONTHLY RECOVERY ESTIMATE
            </div>
            <div className="mb-8">
              <motion.div 
                className="font-mono font-bold text-7xl text-emerald-500"
                style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums' }}
                animate={isPulsing ? { 
                  textShadow: '0 0 10px rgba(16, 185, 129, 0.4)',
                  scale: [1, 1.02, 1]
                } : {}}
                transition={{ duration: 0.1 }}
              >
                ₹{displayValue.toLocaleString()}
              </motion.div>
            </div>

            {/* ANNUAL SYSTEM VALUE */}
            <div className="mt-8 p-6 bg-black/40 rounded-lg border border-emerald-500/20">
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-4">
                ANNUAL SYSTEM VALUE
              </div>
              <motion.div 
                className="font-mono font-bold text-3xl md:text-4xl text-emerald-500"
                style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums' }}
                animate={isPulsing ? { 
                  scale: 1.05
                } : {}}
                transition={{ duration: 0.1 }}
              >
                ₹{annualSystemValue.toLocaleString()}
              </motion.div>
            </div>

            {/* The Seal */}
            <div className="mt-8 text-[10px] font-mono text-emerald-500/40 tracking-widest">
              [ BENCHMARKED AGAINST CLINICFLOW v3 DATA ]
            </div>

            {/* INITIATE FULL SYSTEM AUDIT Button */}
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-emerald-500 text-black px-8 py-4 rounded-full text-sm font-mono font-medium mt-8 hover:bg-emerald-400 transition-all"
            >
              INITIATE FULL SYSTEM AUDIT →
            </button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  </>
);
};

export default ROILab;
