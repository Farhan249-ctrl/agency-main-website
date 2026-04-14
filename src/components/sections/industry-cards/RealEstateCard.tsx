import { motion } from 'framer-motion';

const RealEstateCard = () => {
  return (
    <div className="bg-[#050505] border border-[rgba(16, 185, 129, 0.15)] rounded-2xl p-6 w-full max-w-md backdrop-blur-xl">
      {/* Before Section */}
      <div className="mb-8">
        <div className="bg-white/[0.03] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm text-white/60 mb-1">Property Image</div>
              <motion.div
                initial={{ width: '0%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-1 bg-white/10 rounded-full overflow-hidden"
              >
                <motion.div
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-full bg-white/20"
                />
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-2 text-white/40 text-xs"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            200 copies sent
          </motion.div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/60">Response rate</span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-[#ef4444] font-mono"
          >
            1.2%
          </motion.span>
        </div>
      </div>

      {/* After Section */}
      <div>
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-white/70">Personalization Score</span>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-[#10B981] font-mono font-bold"
            >
              94%
            </motion.span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              whileInView={{ width: '94%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#10B981] to-[#059669]"
            />
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="flex items-center justify-between text-sm bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg px-4 py-3"
        >
          <span className="text-white/70">Deals closed</span>
          <span className="text-[#10B981] font-mono font-bold">↑ 340%</span>
        </motion.div>
      </div>
    </div>
  );
};

export default RealEstateCard;
