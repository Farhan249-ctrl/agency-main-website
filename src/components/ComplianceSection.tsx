import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, Server, FileCheck, AlertTriangle } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "HIPAA Architecture", desc: "Built-in compliance for protected health information with BAA-ready infrastructure." },
  { icon: Lock, title: "End-to-End Encryption", desc: "AES-256 encryption at rest and TLS 1.3 in transit for all data flows." },
  { icon: Eye, title: "Audit Logging", desc: "Complete audit trail of every agent interaction, decision, and data access." },
  { icon: Server, title: "SOC 2 Ready", desc: "Controls mapped to SOC 2 Type II requirements across all five trust criteria." },
  { icon: FileCheck, title: "GDPR Compliant", desc: "Data residency controls, consent management, and right-to-deletion workflows." },
  { icon: AlertTriangle, title: "Incident Response", desc: "24-hour breach notification SLA with automated containment protocols." },
];

const ComplianceSection = () => (
  <section className="section-padding">
    <div className="text-center mb-20">
      <h2 className="text-3xl md:text-5xl mb-4">Security & <span className="text-off-white">Compliance</span></h2>
      <p className="text-muted-foreground font-body">Enterprise-grade security. Non-negotiable.</p>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((c, i) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-surface border border-border-custom rounded-xl p-8 card-hover group"
        >
          <c.icon className="w-7 h-7 text-off-white mb-5 group-hover:text-electric-cyan transition-colors" />
          <h3 className="text-lg mb-3 tracking-normal">{c.title}</h3>
          <p className="text-sm text-off-white/60 font-body leading-relaxed">{c.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ComplianceSection;
