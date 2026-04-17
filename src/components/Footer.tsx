const Footer = () => (
  <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-12">
    <div className="max-w-7xl mx-auto px-6">
      {/* Four-Column Trust Center Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* COLUMN 1: BRAND & VISION */}
        <div className="space-y-6">
          <div
            className="text-2xl font-bold tracking-tighter"
            style={{
              fontFamily: 'Geist Sans, Inter, sans-serif',
              color: '#ffffff',
              textShadow: '-1px 0 rgba(255, 0, 0, 0.5), 1px 0 rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 157, 0.6)',
              letterSpacing: '-0.02em',
              filter: 'drop-shadow(0 0 10px rgba(0, 255, 157, 0.4))'
            }}
          >
            OriGEN AI
          </div>
          <p
            className="text-sm leading-relaxed text-gray-400"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
          >
            Engineering autonomous agent systems that eliminate manual bottlenecks and capture unrecognized revenue.
          </p>
        </div>

        {/* COLUMN 2: SOLUTIONS (Authority Sitemap) */}
        <div>
          <h3 
            className="text-sm font-semibold text-white mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.05em' }}
          >
            Solutions
          </h3>
          <ul className="space-y-3">
            {['ClinicFlow™ (Healthcare)', 'BrokerEdge™ (Real Estate)', 'SalesFlow AI™ (D2C Brands)'].map((item) => (
              <li key={item}>
                <a 
                  href="#"
                  className="text-sm text-[#6b6b8a] hover:text-white transition-colors duration-200"
                  style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: PLATFORM (Technical Lexicon) */}
        <div>
          <h3 
            className="text-sm font-semibold text-white mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.05em' }}
          >
            Platform
          </h3>
          <ul className="space-y-3">
            {['Agentic Orchestration Layer', 'Multi-LLM Architecture', 'Retrieval-Augmented Generation (RAG)', 'MLOps Consulting'].map((item) => (
              <li key={item}>
                <a 
                  href="#"
                  className="text-sm text-[#6b6b8a] hover:text-white transition-colors duration-200"
                  style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 4: TRUST & COMPLIANCE */}
        <div>
          <h3 
            className="text-sm font-semibold text-white mb-4 uppercase tracking-wider"
            style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.05em' }}
          >
            Trust & Compliance
          </h3>
          <ul className="space-y-3">
            {[
              { label: 'HIPAA Ready', icon: '🛡️' },
              { label: 'SOC 2 Architecture', icon: '🔒' },
              { label: 'GDPR Compliant', icon: '✓' },
              { label: '99.9% Agent Uptime', icon: '⚡' }
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <span className="text-[#00FF96]">{item.icon}</span>
                <span 
                  className="text-sm text-[#6b6b8a]"
                  style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/5 pt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Legal Links */}
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Governance Layer'].map((item) => (
              <a 
                key={item}
                href="#"
                className="text-sm text-[#6b6b8a] hover:text-white transition-colors duration-200"
                style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
              >
                {item}
              </a>
            ))}
          </div>
          
          {/* Copyright */}
          <div 
            className="text-sm text-gray-500"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.05em' }}
          >
            © 2026 OriGEN AI. AI-Powered Business Growth.
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
