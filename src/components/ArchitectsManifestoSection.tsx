import { motion } from "framer-motion";

const ArchitectsManifestoSection = () => {
  return (
    <section className="relative bg-[#050505] py-40 overflow-hidden">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(to right, #00FF96 1px, transparent 1px),
            linear-gradient(to bottom, #00FF96 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-5xl md:text-7xl font-black text-white mb-6"
            style={{ 
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              background: 'linear-gradient(to bottom, #FFFFFF, #9CA3AF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            The Architect's Manifesto
          </h2>
        </motion.div>

        {/* Two-Column Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Narrative Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8">
              {/* Key Quote */}
              <div className="relative">
                <div className="absolute -left-4 top-0 text-6xl text-[#00FF96] font-serif opacity-30">
                  "
                </div>
                <p 
                  className="text-xl md:text-2xl text-white leading-relaxed pl-8"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Most teams are drowning in manual work because AI tools currently sit outside the daily flow. We identify the fragile manual systems that break during busy weeks and replace them with invisible, yet omnipotent agents.
                </p>
              </div>

              {/* The AI Productivity Gap */}
              <div>
                <h3 
                  className="text-2xl font-bold text-[#00FF96] mb-4"
                  style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
                >
                  The AI Productivity Gap
                </h3>
                <p 
                  className="text-gray-300 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  High-value people are trapped doing low-value work. Tool fatigue has become the silent killer of innovation. Your best talent spends hours on data entry, follow-ups, and manual coordination—work that should never require human intelligence.
                </p>
              </div>

              {/* Core Principle */}
              <div className="border-l-4 border-[#00FF96] pl-6">
                <h3 
                  className="text-xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}
                >
                  Core Principle
                </h3>
                <p 
                  className="text-gray-300 leading-relaxed italic"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Fix the process first, then automate it. We don't just slap AI onto broken workflows—we rebuild the system from the ground up.
                </p>
              </div>

              {/* Governance Layer */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                <h3 
                  className="text-lg font-semibold text-[#00FF96] mb-3"
                  style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}
                >
                  Governance Layer
                </h3>
                <p 
                  className="text-gray-400 text-sm leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Every agent operates within strict guardrails. We prevent "Shadow AI" risks by ensuring all automated actions are transparent, auditable, and aligned with your compliance requirements. Your data stays yours—always.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dark Tech Visual Container */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Obsidian Background Container */}
            <div 
              className="relative bg-gradient-to-br from-[#0a0a0a] to-[#050505] rounded-2xl p-8 border border-white/10"
              style={{
                boxShadow: '0 0 60px rgba(0, 255, 150, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
              }}
            >
              {/* Glassmorphism Effect */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-30"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                  backdropFilter: 'blur(20px)'
                }}
              />

              {/* Agentic Core Graphic */}
              <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px]">
                {/* Outer Ring */}
                <motion.div
                  className="absolute w-64 h-64 border-2 border-[#00FF96]/30 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Middle Ring */}
                <motion.div
                  className="absolute w-48 h-48 border border-[#00FF96]/50 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Inner Core */}
                <div 
                  className="absolute w-32 h-32 bg-gradient-to-br from-[#00FF96] to-[#00CC7A] rounded-full"
                  style={{
                    boxShadow: '0 0 40px rgba(0, 255, 150, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.3)'
                  }}
                >
                  {/* Core Pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.6, 0.8, 0.6]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      boxShadow: '0 0 60px rgba(0, 255, 150, 0.8)'
                    }}
                  />
                </div>

                {/* Data Flow Lines */}
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-16 bg-gradient-to-b from-transparent via-[#00FF96] to-transparent"
                    style={{
                      transform: `rotate(${i * 90}deg) translateY(-120px)`,
                      opacity: 0.4
                    }}
                    animate={{
                      opacity: [0.2, 0.6, 0.2]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                  />
                ))}

                {/* Center Label */}
                <div className="relative z-20 text-center mt-4">
                  <div 
                    className="text-sm font-bold text-[#00FF96] uppercase tracking-widest mb-1"
                    style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    AGENTIC CORE
                  </div>
                  <div 
                    className="text-xs text-gray-400"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Autonomous Intelligence
                  </div>
                </div>
              </div>

              {/* Stats Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs">
                <div className="text-gray-500 font-mono" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  SYSTEM: ONLINE
                </div>
                <div className="text-gray-500 font-mono" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                  UPTIME: 99.9%
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectsManifestoSection;
