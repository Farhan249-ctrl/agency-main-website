import React from 'react';
import { motion } from 'framer-motion';

// --- DATA LAYER: DEFINED OUTSIDE COMPONENT TO PREVENT RE-RENDERS ---
const ingressEvents = [
  '[22:14:02] INBOUND: WhatsApp Patient Inquiry',
  '[22:14:05] DATA SCRAPE: Real Estate Propensity Score: 0.89',
  '[22:14:29] DATA SCRAPE: Medical History Sync',
  '[22:14:32] INBOUND: Phone Call Transcription',
  '[22:14:35] DATA SCRAPE: Property Valuation Update'
]; // No stray semicolons or characters after this bracket

const agentReasoning = [
  '> Intent: Urgent Triage | Action: HIPAA-Secure Booking | Status: RESOLVED',
  '> Intent: Lead Qual | Action: Property Value Update | Status: RESOLVED',
  '> Intent: D2C Support | Action: Cart Recovery Sent | Status: RESOLVED'
];

export const SystemIngressHub = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl mx-auto p-1">
      {/* Pane A: Live Ingress Log */}
      <div className="bg-[#0a0a0a] border border-emerald-500/20 rounded-xl p-4 overflow-hidden h-[200px] relative">
        <div className="text-[10px] font-mono text-emerald-500/40 uppercase tracking-widest mb-4 border-b border-emerald-500/10 pb-2">
          System Ingress Monitor
        </div>
        <div className="space-y-2">
          {ingressEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="text-[10px] font-mono text-emerald-400/80 leading-tight"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              {event}
            </motion.div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
      </div>

      {/* Pane B: Agent Reasoning */}
      <div className="bg-[#0a0a0a] border border-emerald-500/20 rounded-xl p-4 overflow-hidden h-[200px] relative">
        <div className="text-[10px] font-mono text-emerald-500/40 uppercase tracking-widest mb-4 border-b border-emerald-500/10 pb-2">
          Agent Reasoning Engine
        </div>
        <div className="space-y-3">
          {agentReasoning.map((logic, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 4, delay: i * 1.5 }}
              className="font-mono text-[11px] text-white/90 leading-tight"
            >
              {logic}
            </motion.div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

export default SystemIngressHub;
