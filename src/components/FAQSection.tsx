import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How is this different from a chatbot?", a: "Chatbots follow scripts. Our agents reason, learn, and take autonomous action — booking appointments, qualifying leads, recovering carts — without human intervention. They integrate into your existing systems and handle end-to-end workflows." },
  { q: "What if it doesn't work for my business?", a: "That's why we start with a ₹4,999 audit. We'll map your exact revenue leaks and project ROI before you commit to deployment. If we can't demonstrate clear value, we'll tell you honestly." },
  { q: "How long until I see results?", a: "Most clients see measurable impact within the first 48 hours of deployment. Full optimization takes 14 days. We track everything in a live dashboard you can access anytime." },
  { q: "Is my patient/customer data safe?", a: "Absolutely. We build on HIPAA-compliant architecture with end-to-end encryption, role-based access controls, and complete audit logging. Your data never trains public models." },
  { q: "Do I need to change my existing tools?", a: "No. We integrate with your existing CRM, booking system, and communication channels. We add intelligence on top of your current stack — not replace it." },
  { q: "What happens after the 14-day pilot?", a: "You'll have full performance data to decide. Most clients move to a monthly plan because the ROI is clear. No lock-in contracts — you stay because it works." },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-padding">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl mb-4">Common <span className="text-electric-cyan">Questions</span></h2>
      </div>
      <div className="max-w-3xl mx-auto">
        {faqs.map((f, i) => (
          <div
            key={i}
            className={`border-b border-border-custom transition-all ${open === i ? "border-l-2 border-l-electric-cyan pl-4" : "pl-0"}`}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between py-6 text-left"
            >
              <span className="font-body font-medium text-off-white/90 pr-8">{f.q}</span>
              <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-off-white/60 font-body leading-relaxed pb-6">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
