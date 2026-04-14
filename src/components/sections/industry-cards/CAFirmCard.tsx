import { motion } from 'framer-motion';

const CAFirmCard = () => {
  const steps = [
    { label: 'Client Inquiry', status: 'start' },
    { label: 'AI Response', status: 'active', time: '0.3 sec' },
    { label: 'Documents Collected', status: 'complete' },
    { label: 'Deadline Tracked', status: 'complete' },
    { label: 'Client Updated', status: 'complete' }
  ];

  return (
    <div className="bg-[#050505] border border-[rgba(16, 185, 129, 0.15)] rounded-2xl p-6 w-full max-w-md backdrop-blur-xl">
      <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-6">
        Automated Workflow
      </div>
      
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.label} className="relative">
            {/* Step */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex items-center gap-4"
            >
              <div className="flex-shrink-0">
                {step.status === 'start' && (
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white/40" />
                  </div>
                )}
                {step.status === 'active' && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </motion.div>
                )}
                {step.status === 'complete' && (
                  <div className="w-8 h-8 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="text-sm text-white/90">{step.label}</div>
                {step.time && (
                  <div className="text-[10px] font-mono text-[#10B981]">{step.time}</div>
                )}
              </div>
            </motion.div>

            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: '24px' }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                className="absolute left-4 top-8 w-px bg-white/10"
              />
            )}
          </div>
        ))}
      </div>

      {/* Lost Marker (at the end of before state) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="mt-6 pt-6 border-t border-white/[0.08] flex items-center gap-3 text-[#ef4444]"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
        <span className="text-sm font-medium">Before: Client Lost</span>
      </motion.div>
    </div>
  );
};

export default CAFirmCard;
