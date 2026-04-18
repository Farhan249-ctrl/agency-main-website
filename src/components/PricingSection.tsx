import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "AI Readiness Audit",
    price: "₹4,999",
    period: "one-time",
    featured: false,
    features: [
      "Full workflow analysis",
      "Revenue leak identification",
      "Automation opportunity map",
      "Custom ROI projection",
      "30-minute strategy call",
    ],
  },
  {
    name: "14-Day Rapid Deployment Pilot",
    price: "₹9,999",
    period: "setup + usage",
    featured: true,
    badge: "Most Popular",
    features: [
      "Everything in Audit",
      "Custom AI agent built & deployed",
      "WhatsApp + Voice integration",
      "14-day live pilot with real patients/leads",
      "Performance dashboard access",
      "Dedicated Slack support channel",
    ],
  },
];

const PricingSection = () => {

  return (
    <section className="section-padding" id="pricing">
    <div className="text-center mb-20">
      <h2 className="text-3xl md:text-5xl mb-4">Start <span className="font-accent">Risk-Free</span></h2>
      <p className="text-muted-foreground font-body">No long-term contracts. Prove ROI first.</p>
    </div>
    <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
      {plans.map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className={`relative rounded-2xl p-8 border min-h-[500px] flex flex-col ${
            p.featured
              ? "bg-surface precision-border shadow-[0_0_40px_-10px_hsl(160_84%_39%/0.15)]"
              : "bg-background precision-border"
          }`}
        >
          {p.badge && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-electric-cyan text-primary-foreground text-xs font-medium px-4 py-1 rounded-full z-10">
              {p.badge}
            </div>
          )}
          <h3 className="text-xl tracking-normal mb-2">{p.name}</h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-2xl text-electric-cyan font-mono">₹</span>
            <span className="text-5xl font-bold text-electric-cyan">{p.price.replace('₹', '').replace(',', '')}</span>
            <span className="text-sm text-muted-foreground">/ {p.period}</span>
          </div>
          <ul className="space-y-3 mb-8">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm font-body text-off-white/80">
                <Check className="w-4 h-4 text-electric-cyan mt-0.5 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => window.open('https://calendly.com/farhanshaik44000/30min', '_blank')}
            className={`block text-center py-3 rounded-full text-sm font-medium transition-transform hover:-translate-y-px active:translate-y-0 mt-auto hover:scale-105 ${
              p.featured
                ? "bg-electric-cyan text-primary-foreground green-luminescence"
                : "border border-electric-cyan/50 text-electric-cyan hover:bg-electric-cyan/10"
            }`}
          >
            Get Started →
          </button>
        </motion.div>
      ))}
    </div>
  </section>
  );
};

export default PricingSection;
