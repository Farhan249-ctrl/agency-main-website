import { motion } from "framer-motion";
import { Play } from "lucide-react";

const cases = [
  { niche: "ClinicFlow", title: "Multi-specialty Clinic", stat: "₹3.2L/mo recovered", desc: "Reduced no-shows by 67% and automated 94% of appointment scheduling." },
  { niche: "BrokerEdge", title: "Premium Real Estate Broker", stat: "142 leads reactivated", desc: "Revived a 2,000+ lead database and booked 38 site visits in 30 days." },
  { niche: "SalesFlow AI", title: "D2C Fashion Brand", stat: "28% cart recovery", desc: "Automated WhatsApp recovery sequences converting ₹4.2L in abandoned carts monthly." },
];

const CaseStudies = () => (
  <section className="section-padding" id="cases">
    <div className="text-center mb-20">
      <h2 className="text-3xl md:text-5xl mb-4">Live Demo <span className="font-accent">Builds</span></h2>
      <p className="text-muted-foreground font-body">Proof, not promises.</p>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      {cases.map((c, i) => (
        <motion.div
          key={c.niche}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="bg-surface precision-border rounded-xl overflow-hidden group"
        >
          <div className="relative h-48 bg-background flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-electric-cyan/20 flex items-center justify-center group-hover:bg-electric-cyan/30 transition-colors cursor-pointer">
              <Play className="w-6 h-6 text-electric-cyan ml-0.5" />
            </div>
          </div>
          <div className="p-6">
            <span className="text-xs font-body font-medium text-electric-cyan uppercase tracking-widest">{c.niche}</span>
            <h3 className="text-lg mt-2 mb-1 tracking-normal">{c.title}</h3>
            <div className="stat-num text-2xl text-electric-cyan my-3">{c.stat}</div>
            <p className="text-sm text-off-white/60 font-body leading-relaxed">{c.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default CaseStudies;
