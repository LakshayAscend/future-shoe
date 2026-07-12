import { useState, useEffect } from 'react';

export default function Navbar({ onNavClick, activeSection }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-nav">
      <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }}>AIRMAX FLUX</a>

      <div className="nav-links">
        <a href="#hero" className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onNavClick('hero'); }}>Overview</a>
        <a href="#air-cushion" className={`nav-link ${activeSection === 'air-cushion' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onNavClick('air-cushion'); }}>Technology</a>
        <a href="#specs" className={`nav-link ${activeSection === 'specs' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onNavClick('specs'); }}>Specifications</a>
        <a href="#cta" className="nav-link" onClick={(e) => { e.preventDefault(); onNavClick('cta'); }}>Contact</a>
      </div>

      <a href="#cta" className="nav-cta" onClick={(e) => { e.preventDefault(); onNavClick('cta'); }}>Pre-Order</a>
    </nav>
  );
}
