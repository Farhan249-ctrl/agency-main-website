import { useModal } from '../App';

const Navbar = () => {
  const { openModal } = useModal();
  
  const navLinks = [
    { name: 'Infrastructure', href: '#infrastructure' },
    { name: 'ROI Lab', href: '#roi-lab' },
    { name: 'Sectors', href: '#sectors' },
    { name: 'Manifesto', href: '#manifesto' }
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] h-16 bg-black/50 backdrop-blur-2xl border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-8 h-full flex items-center justify-between">
        
        {/* Brand Identity: OriGEN AI */}
        <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <span className="text-xl font-semibold tracking-tight text-white">
            Ori
          </span>
          <span className="text-xl font-semibold tracking-tight text-[#10B981]">
            GEN
          </span>
          <span className="text-xl font-semibold tracking-tight text-white">
            AI
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[14px] font-medium tracking-tight text-[#999999] hover:text-white transition-colors duration-200"
              style={{ fontFamily: 'Geist Sans, sans-serif' }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Initialize Button */}
        <div className="flex items-center">
          <button
            onClick={openModal}
            className="hidden md:flex items-center bg-white text-black font-medium text-[14px] px-5 py-2 rounded-full hover:bg-white/90 shadow-sm transition-all duration-200"
            style={{ fontFamily: 'Geist Sans, sans-serif' }}
          >
            Initialize Audit
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;