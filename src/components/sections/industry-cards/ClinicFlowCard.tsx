import { motion } from 'framer-motion';

const ClinicFlowCard = () => {
  return (
    <div className="bg-[#050505] border border-[rgba(16, 185, 129, 0.15)] rounded-2xl p-6 w-full max-w-md backdrop-blur-xl">
      {/* Patient Messages */}
      <div className="mb-6">
        <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-4">
          Patient Messages
        </div>
        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-start gap-3 bg-white/[0.03] rounded-lg p-3"
          >
            <div className="w-2 h-2 rounded-full bg-white/20 mt-2" />
            <div>
              <div className="text-xs text-white/60">Rahul</div>
              <div className="text-sm text-white/90">"Is slot available?"</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-start gap-3 bg-white/[0.03] rounded-lg p-3"
          >
            <div className="w-2 h-2 rounded-full bg-white/20 mt-2" />
            <div>
              <div className="text-xs text-white/60">Priya</div>
              <div className="text-sm text-white/90">"Follow up on visit"</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-start gap-3 bg-white/[0.03] rounded-lg p-3"
          >
            <div className="w-2 h-2 rounded-full bg-white/20 mt-2" />
            <div>
              <div className="text-xs text-white/60">Anil</div>
              <div className="text-sm text-white/90">"Book appointment"</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Late Reply Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex items-center justify-between bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-lg px-4 py-3 mb-6"
      >
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-[#ef4444] font-mono text-xs font-bold"
          >
            LATE REPLY ⚠️
          </motion.div>
        </div>
        <div className="text-[#ef4444] font-mono text-sm">50+ today</div>
      </motion.div>

      {/* ClinicFlow AI Active */}
      <div className="border-t border-white/[0.08] pt-6">
        <div className="flex items-center gap-2 mb-4">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-[#10B981]"
          />
          <div className="text-[10px] font-mono text-[#10B981] uppercase tracking-wider">
            ClinicFlow AI Active
          </div>
        </div>
        <div className="space-y-2">
          {['Call Agent', 'Booking Agent', 'Follow-up'].map((agent, index) => (
            <motion.div
              key={agent}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 1 + index * 0.2 }}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-white/70">{agent}</span>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
                  className="w-1.5 h-1.5 rounded-full bg-[#10B981]"
                />
                <span className="text-[10px] font-mono text-[#10B981]">LIVE</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClinicFlowCard;
