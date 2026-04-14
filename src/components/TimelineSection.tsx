import { motion } from "framer-motion";

const steps = [
  { day: "Day 1", title: "Discovery Audit", desc: "We analyze your current workflow, identify revenue leaks, and map the automation opportunity." },
  { day: "Days 2-5", title: "System Architecture", desc: "Custom agent design, conversation flows, integrations blueprint, and security planning." },
  { day: "Days 6-14", title: "Rapid Deployment", desc: "Build, test, and launch your autonomous agent system with live monitoring." },
  { day: "Month 2+", title: "Optimize & Scale", desc: "Continuous learning, A/B testing, expanding to new channels and use cases." },
];

const TimelineSection = () => (
  <section className="section-padding" id="platform">
    <div className="text-center mb-20">
      <h2 className="text-3xl md:text-5xl mb-4">From <span className="font-accent">Audit</span> to Revenue</h2>
      <p className="text-muted2 font-body font-light">Your 14-day deployment timeline.</p>
    </div>
    <div className="relative">
      <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-border-custom" />
      <div className="grid md:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <motion.div
            key={s.day}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative"
          >
            <div className="hidden md:flex w-4 h-4 rounded-full bg-electric-cyan border-4 border-background mx-auto mb-8 relative z-10" />
            <div className="text-xs font-body font-medium text-electric-cyan uppercase tracking-widest mb-2">{s.day}</div>
            <h3 className="text-lg mb-2 tracking-normal">{s.title}</h3>
            <p className="text-sm text-off-white/60 font-body leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TimelineSection;
