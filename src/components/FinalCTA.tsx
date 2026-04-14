import { motion } from "framer-motion";

const FinalCTA = () => (
  <section className="relative py-[180px] overflow-hidden" id="contact">
    <div className="absolute inset-0 cyan-glow-strong pointer-events-none" />
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative max-w-[800px] mx-auto px-6 text-center"
    >
      <h2 className="text-4xl md:text-6xl mb-6">
        Your Revenue Leak is Running <span className="text-electric-cyan font-accent">Right Now.</span>
      </h2>
      <p className="text-off-white/60 font-body text-lg mb-10 max-w-lg mx-auto font-light leading-relaxed">
        Every hour without automation is revenue you'll never recover. Let's fix that in 14 days.
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 bg-electric-cyan text-primary-foreground px-10 py-5 rounded-full text-lg font-body font-medium hover:-translate-y-px active:translate-y-0 transition-transform cyan-glow-effect"
      >
        Book Your Free Discovery Call →
      </a>
    </motion.div>
  </section>
);

export default FinalCTA;
