import { motion } from 'framer-motion';
import { Cpu, Brain, Layers, MessageSquare, Shield, Activity } from 'lucide-react';
import { useState, memo } from 'react';

const cards = [
  { icon: Cpu, title: "Serverless Orchestration", desc: "Event-driven agent pipelines that scale to zero when idle and spin up in milliseconds." },
  { icon: Brain, title: "Agentic RAG", desc: "Retrieval-augmented generation with domain-specific knowledge bases for precise, contextual responses." },
  { icon: Layers, title: "Multi-LLM Router", desc: "Intelligent model selection across providers. Right model for each task, optimized for cost and latency." },
  { icon: MessageSquare, title: "Omnichannel Layer", desc: "WhatsApp, Voice, SMS, Web Chat — unified conversation state across every touchpoint." },
  { icon: Shield, title: "Zero-Trust Security", desc: "End-to-end encryption, role-based access, audit logging, and HIPAA-compliant data handling." },
  { icon: Activity, title: "Active Model Management", desc: "Continuous monitoring, drift detection, and automated retraining triggers for peak performance." },
];

const schemaCode = {
  'Serverless Orchestration': `version: '2.1'
services:
  - event-driven-agents
  - auto-scaling
  - zero-downtime
deployment:
  provider: aws
  runtime: nodejs
  timeout: 30s`,
  'Agentic RAG': `version: '3.0'
knowledge_base:
  type: domain-specific
  embedding: text-ada-002
  retrieval: hybrid
performance:
  latency: <200ms
  accuracy: 98.5%`,
  'Multi-LLM Router': `version: '1.5'
router:
  strategy: intelligent-selection
  models:
    - gpt-4
    - claude-3
    - gemini-pro
  optimization: cost-latency`,
  'Omnichannel Layer': `version: '4.2'
channels:
  - whatsapp
  - voice
  - sms
  - web-chat
state: unified
encryption: e2e`,
  'Zero-Trust Security': `version: '5.0'
security:
  - end-to-end-encryption
  - rbac
  - audit-logging
  compliance:
    - hipaa
    - gdpr
    - soc2`,
  'Active Model Management': `version: '2.3'
monitoring:
  - drift-detection
  - performance-tracking
  - auto-retraining
alerts:
  - slack
  - email
  - dashboard`
};

const BentoGrid = memo(() => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="section-padding">
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl mb-6 font-bold tracking-tight">Engineering <span className="text-electric-cyan font-mono font-semibold">Under the Hood</span></h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface bento-border rounded-xl overflow-hidden group glass-card relative"
            onMouseEnter={() => setHoveredCard(c.title)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors cursor-pointer">
              <c.icon className="w-8 h-8 text-emerald-500 mb-5 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-lg mb-3 font-semibold tracking-normal">{c.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed tracking-normal">{c.desc}</p>
            
            {/* Hover-to-Code Overlay */}
            {hoveredCard === c.title && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm p-4 rounded-xl overflow-hidden z-50"
              >
                <div className="h-full overflow-y-auto">
                  <div className="text-xs font-mono text-electric-cyan mb-2"># {c.title} Configuration</div>
                  <pre className="text-xs text-green-400 font-mono whitespace-pre-wrap">
                    {schemaCode[c.title as keyof typeof schemaCode]}
                  </pre>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
});

export default BentoGrid;
