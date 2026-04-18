import { useState, useEffect } from 'react';

const peakEfficiencyMetrics = [
  'EFFICIENCY: 97.3% // DECISION VELOCITY: 0.8s // ERROR RATE: 0.02%'
];

export const UnifiedNavigationHub = () => {
  const [currentMetric, setCurrentMetric] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % peakEfficiencyMetrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[rgba(5,5,5,0.8)] backdrop-blur-[20px] border-b border-emerald-500/10">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="font-display text-xl tracking-tighter">
          Ori<span className="text-[#10B981] font-black drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">GEN</span> AI
        </div>

        {/* PEAK_EFFICIENCY_METRIC */}
        <div className="hidden md:flex items-center gap-8 nav-medium text-sm text-off-white/70">
          <a href="#solutions" className="hover:text-off-white transition-colors">Solutions</a>
          <a href="#platform" className="hover:text-off-white transition-colors">Platform</a>
          <a href="#roi" className="hover:text-off-white transition-colors text-sovereign-green">ROI Lab</a>
          <a href="#cases" className="hover:text-off-white transition-colors">Case Studies</a>
          <a href="#pricing" className="hover:text-off-white transition-colors text-sovereign-green">Pricing</a>
        </div>

        {/* Efficiency Metric */}
        <div className="text-[10px] font-mono text-emerald-400 metadata-flicker">
          {peakEfficiencyMetrics[currentMetric]}
        </div>

        {/* CTA */}
        <button
          onClick={() => window.open('https://calendly.com/farhanshaik44000/30min', '_blank')}
          className="hidden md:inline-flex items-center gap-2 bg-sovereign-green text-primary-foreground px-5 py-2.5 rounded-full text-sm font-body font-medium hover:-translate-y-px active:translate-y-0 transition-transform hover:scale-105"
        >
          Book Discovery Audit
        </button>
      </div>
    </div>
  );
};

export default UnifiedNavigationHub;
