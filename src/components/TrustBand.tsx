const logos = ["Make.com", "Voiceflow", "ElevenLabs", "Twilio", "WhatsApp API", "Airtable"];

const TrustBand = () => (
  <section className="bg-surface py-6 border-y border-border-custom">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-8">
          {logos.map((l) => (
            <span key={l} className="text-sm font-body font-medium text-off-white/30 tracking-wide uppercase">{l}</span>
          ))}
        </div>
        <div className="text-xs font-body font-medium text-electric-cyan tracking-wide">
          HIPAA Architecture · SOC 2 Ready · GDPR Compliant
        </div>
      </div>
    </div>
  </section>
);

export default TrustBand;
