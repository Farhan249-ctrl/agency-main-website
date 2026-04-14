import { motion } from "framer-motion";
import { Linkedin, MessageCircle } from "lucide-react";

const FounderSection = () => (
  <section className="section-padding">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-2 gap-16 items-center"
    >
      <div className="bg-surface border border-border-custom rounded-2xl h-[400px] flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-electric-cyan/10 border-2 border-electric-cyan/30 flex items-center justify-center">
          <span className="font-display text-4xl text-electric-cyan">F</span>
        </div>
      </div>
      <div>
        <h2 className="text-3xl md:text-4xl mb-6">Built by an engineer, <span className="text-electric-cyan">not a marketer.</span></h2>
        <p className="text-off-white/70 font-body leading-relaxed mb-4">
          I started OriGEN AI because I watched clinics lose patients to voicemail, brokers lose leads to spreadsheets, and D2C brands bleed money on ads that filled leaky funnels.
        </p>
        <p className="text-off-white/70 font-body leading-relaxed mb-8">
          Every system we build is engineered for one outcome: measurable revenue recovery. No vanity metrics. No dashboards you'll never check. Just autonomous agents that do the work your team can't scale to do.
        </p>
        <div className="flex gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border-custom rounded-full px-5 py-2.5 text-sm font-body text-off-white/70 hover:border-electric-cyan/30 transition-colors"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-border-custom rounded-full px-5 py-2.5 text-sm font-body text-off-white/70 hover:border-electric-cyan/30 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

export default FounderSection;
