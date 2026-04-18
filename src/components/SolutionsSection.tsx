import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const niches = [
  {
    id: "clinic",
    label: "ClinicFlow",
    headline: "Never Lose a Patient to a Missed Call Again",
    features: [
      "AI receptionist answers in 2.7 seconds, 24/7",
      "Automated appointment booking & rescheduling",
      "Post-visit follow-up & review collection",
      "Insurance verification automation",
    ],
    chat: [
      { from: "patient", text: "Hi, is Dr. Sharma available tomorrow?" },
      { from: "agent", text: "Yes! Dr. Sharma has slots at 10am and 3pm tomorrow. Would you like to book?" },
      { from: "patient", text: "10am works" },
      { from: "agent", text: "✓ Booked! You'll receive a confirmation SMS shortly. See you tomorrow! 🏥" },
    ],
  },
  {
    id: "broker",
    label: "BrokerEdge",
    headline: "Activate Your Dead Database in 48 Hours",
    features: [
      "AI qualifies and nurtures leads via WhatsApp",
      "Automated site visit scheduling",
      "Smart follow-up sequences based on intent signals",
      "Real-time lead scoring and priority routing",
    ],
    chat: [
      { from: "lead", text: "I saw your listing for the 3BHK in Adyar" },
      { from: "agent", text: "Great choice! It's a 1,850 sqft unit at ₹1.2Cr. Would you like to schedule a site visit?" },
      { from: "lead", text: "What's the EMI?" },
      { from: "agent", text: "At 8.5% for 20 years, EMI would be ~₹1.04L/month. I can connect you with our loan partner for pre-approval. Want to visit this Saturday?" },
    ],
  },
  {
    id: "d2c",
    label: "SalesFlow AI",
    headline: "Recover 30% of Abandoned Carts Automatically",
    features: [
      "Real-time cart abandonment recovery via WhatsApp",
      "Personalized product recommendations",
      "Post-purchase upsell & feedback automation",
      "COD to prepaid conversion nudges",
    ],
    chat: [
      { from: "customer", text: "Hey, I added items but didn't complete checkout" },
      { from: "agent", text: "Hi! 👋 I noticed your cart with the Wireless Earbuds (₹2,499). Here's an exclusive 10% off if you complete your order in the next 2 hours!" },
      { from: "customer", text: "Apply the code" },
      { from: "agent", text: "✓ SAVE10 applied! Your total: ₹2,249. Here's your checkout link 🛒" },
    ],
  },
];

const SolutionsSection = () => {
  const [active, setActive] = useState(0);
  const niche = niches[active];

  return (
    <section className="section-padding" id="solutions">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl mb-4">Autonomous Agents for <span className="text-electric-cyan">Your Niche</span></h2>
      </div>
      <div className="flex justify-center mb-16">
        <div className="inline-flex bg-surface rounded-full p-1 border border-border-custom">
          {niches.map((n, i) => (
            <button
              key={n.id}
              onClick={() => setActive(i)}
              className={`px-6 py-2.5 rounded-full text-sm font-body font-medium transition-all ${
                active === i ? "bg-electric-cyan text-primary-foreground" : "text-muted-foreground hover:text-off-white"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={niche.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h3 className="text-2xl md:text-3xl mb-8 tracking-normal">
              {niche.id === "clinic" && "Never "}<span className="font-accent">{niche.id === "clinic" && "Lose"}{niche.id === "broker" && "Activate"}{niche.id === "d2c" && "Recover"}</span>{" "}{niche.headline.split(" ").slice(niche.id === "clinic" ? 2 : niche.id === "broker" ? 1 : 1).join(" ")}
            </h3>
            <ul className="space-y-4">
              {niche.features.map((f) => (
                <li key={f} className="flex items-start gap-3 font-body text-off-white/80 font-light">
                  <ArrowRight className="w-4 h-4 text-electric-cyan mt-1 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => window.open('https://calendly.com/farhanshaik44000/30min', '_blank')}
              className="inline-flex items-center gap-2 bg-electric-cyan text-primary-foreground px-6 py-3 rounded-full text-sm font-body font-medium mt-10 hover:-translate-y-px active:translate-y-0 transition-transform cyan-glow-effect hover:scale-105"
            >
              Deploy {niche.label} →
            </button>
          </div>
          <div className="bg-surface rounded-2xl border border-border-custom p-4">
            <div className="bg-background rounded-xl p-6 max-w-sm mx-auto">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border-custom">
                <div className="w-10 h-10 rounded-full bg-electric-cyan/20 flex items-center justify-center">
                  <span className="text-electric-cyan font-display text-sm">AI</span>
                </div>
                <div>
                  <div className="text-sm font-body font-medium">{niche.label} Agent</div>
                  <div className="text-xs text-electric-cyan font-body font-light">Online</div>
                </div>
              </div>
              <div className="space-y-3">
                {niche.chat.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from !== "agent" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs font-body leading-relaxed font-light ${
                        msg.from !== "agent"
                          ? "bg-electric-cyan/20 text-off-white"
                          : "bg-surface text-off-white/80"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default SolutionsSection;
