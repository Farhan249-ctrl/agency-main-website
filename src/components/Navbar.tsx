import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../App';

const Navbar = () => {
  const { openModal } = useModal();
  const [activeLink, setActiveLink] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active state logic based on scroll position
      const sections = ['infrastructure', 'revenue-lab', 'sectors', 'manifesto'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveLink(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        .navbar-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          height: 60px;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 0.5px solid rgba(255, 255, 255, 0.1);
          transition: background 0.3s ease;
        }
        @media (max-width: 768px) {
          .navbar-container {
            height: 50px;
          }
        }
        .navbar-container.scrolled {
          background: rgba(0, 0, 0, 0.85);
        }
        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .navbar-logo {
          font-family: 'Geist Sans', 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          text-shadow: -1px 0 rgba(255, 0, 0, 0.5), 1px 0 rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 157, 0.6);
          letter-spacing: -0.02em;
          filter: drop-shadow(0 0 10px rgba(0, 255, 157, 0.4));
        }
        @media (max-width: 768px) {
          .navbar-logo {
            text-shadow: -0.5px 0 rgba(255, 0, 0, 0.3), 0.5px 0 rgba(0, 255, 255, 0.3), 0 0 15px rgba(0, 255, 157, 0.4);
            filter: drop-shadow(0 0 6px rgba(0, 255, 157, 0.3));
          }
        }
        .navbar-nav {
          display: flex;
          align-items: center;
          gap: 40px;
        }
        .navbar-link {
          position: relative;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          letter-spacing: -0.02em;
          padding: 8px 16px;
          border-radius: 9999px;
          transition: all 0.3s ease;
        }
        .navbar-link:hover {
          color: rgba(255, 255, 255, 0.9);
          background: rgba(255, 255, 255, 0.05);
        }
        .navbar-link-indicator {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 20px;
          height: 2px;
          background: #00FF9D;
          border-radius: 9999px;
          box-shadow: 0 0 10px rgba(0, 255, 157, 0.6);
          transition: transform 0.3s ease;
          will-change: transform;
        }
        .navbar-link:hover .navbar-link-indicator {
          transform: translateX(-50%) scaleX(1);
        }
        .navbar-link.active {
          color: rgba(255, 255, 255, 0.95);
        }
        .navbar-link.active .navbar-link-indicator {
          transform: translateX(-50%) scaleX(1);
        }
        .navbar-button {
          font-family: 'Geist Sans', 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #050505;
          background: #00FF9D;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
          will-change: transform, box-shadow;
          animation: breath 3s ease-in-out infinite;
        }
        @media (max-width: 768px) {
          .navbar-button {
            display: none;
          }
        }
        @keyframes breath {
          0%, 100% {
            box-shadow: 0 0 10px rgba(0, 255, 157, 0.4);
          }
          50% {
            box-shadow: 0 0 20px rgba(0, 255, 157, 0.6);
          }
        }
        .navbar-button:hover {
          background: #00FF9D;
          transform: scale(1.02);
          animation: none;
          box-shadow: 0 0 25px rgba(0, 255, 157, 0.7);
        }
        .navbar-button:active {
          transform: scale(0.95);
        }
        @media (max-width: 1024px) {
          .navbar-nav {
            display: none;
          }
          .mobile-menu-button {
            display: block;
          }
        }
        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
        }
        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .mobile-menu.open {
          opacity: 1;
          pointer-events: auto;
        }
        .mobile-menu-link {
          font-family: 'Geist Sans', 'Inter', sans-serif;
          font-size: 32px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          letter-spacing: -0.02em;
          transition: color 0.3s ease;
        }
        .mobile-menu-link:hover {
          color: #00FF9D;
        }
        .mobile-menu-close {
          position: absolute;
          top: 24px;
          right: 24px;
          background: none;
          border: none;
          color: white;
          font-size: 32px;
          cursor: pointer;
        }
      `}</style>
      <nav className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-content">
          {/* Left: Brand Anchor */}
          <div className="navbar-logo">
            OriGen AI
          </div>

          {/* Center: Fluid Navigation Track */}
          <div className="navbar-nav">
            <a href="#infrastructure" className={`navbar-link ${activeLink === 'infrastructure' ? 'active' : ''}`} aria-label="Navigate to Infrastructure section">
              <span className="navbar-link-indicator"></span>
              Infrastructure
            </a>
            <a href="#revenue-lab" className={`navbar-link ${activeLink === 'revenue-lab' ? 'active' : ''}`} aria-label="Navigate to Revenue Lab section">
              <span className="navbar-link-indicator"></span>
              Revenue Lab
            </a>
            <a href="#sectors" className={`navbar-link ${activeLink === 'sectors' ? 'active' : ''}`} aria-label="Navigate to Sectors section">
              <span className="navbar-link-indicator"></span>
              Sectors
            </a>
            <a href="#manifesto" className={`navbar-link ${activeLink === 'manifesto' ? 'active' : ''}`} aria-label="Navigate to Manifesto section">
              <span className="navbar-link-indicator"></span>
              Manifesto
            </a>
          </div>

          {/* Right: CTA Buttons */}
          <div className="flex gap-3">
            <Link
              to="/book"
              className="navbar-button"
              aria-label="Book Strategy Call"
            >
              Book Strategy Call
            </Link>
            <button
              onClick={openModal}
              className="navbar-button"
              aria-label="Initiate Discovery Audit modal"
            >
              Initiate Discovery Audit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close mobile menu"
        >
          ✕
        </button>
        <a href="#infrastructure" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)} aria-label="Navigate to Infrastructure section">
          Infrastructure
        </a>
        <a href="#revenue-lab" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)} aria-label="Navigate to Revenue Lab section">
          Revenue Lab
        </a>
        <a href="#sectors" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)} aria-label="Navigate to Sectors section">
          Sectors
        </a>
        <a href="#manifesto" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)} aria-label="Navigate to Manifesto section">
          Manifesto
        </a>
        <Link to="/book" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)} aria-label="Book Strategy Call">
          Book Strategy Call
        </Link>
      </div>
    </>
  );
};

export default Navbar;