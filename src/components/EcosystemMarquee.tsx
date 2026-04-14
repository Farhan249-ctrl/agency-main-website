import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

const EcosystemMarquee = () => {
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();

  const integrations = [
    'ELEVENLABS',
    'TWILIO',
    'WHATSAPP API',
    'MAKE.COM',
    'AIRTABLE',
    'OPENAI',
    'ANTHROPIC',
    'VOICEFLOW'
  ];

  // Duplicate the array for seamless infinite loop
  const marqueeItems = [...integrations, ...integrations, ...integrations, ...integrations];

  const handleMouseEnter = () => {
    setIsHovered(true);
    controls.stop();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    controls.start({
      x: [0, -1000],
      transition: {
        duration: 30,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear"
      }
    });
  };

  return (
    <section 
      className="w-full py-12 bg-[#050505] overflow-hidden relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Radial Gradient Background - Moves Opposite Direction */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          x: [0, 100],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)'
        }}
      />

      {/* High-Velocity Marquee with Glass Capsules */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={isHovered ? { x: [0, -500] } : { x: [0, -1000] }}
          transition={{
            duration: isHovered ? 60 : 30,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear"
          }}
        >
          {marqueeItems.map((item, index) => (
            <motion.div
              key={`${item}-${index}`}
              className="rounded-xl border border-[#10B981]/20 bg-white/5 backdrop-blur-md px-8 py-3"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.2em',
                color: 'white'
              }}
              whileHover={{
                boxShadow: '0 0 20px rgba(16,185,129,0.25)'
              }}
              transition={{ duration: 0.3 }}
            >
              {item}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EcosystemMarquee;
