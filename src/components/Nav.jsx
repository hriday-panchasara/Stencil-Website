import { useState, useEffect } from 'react';

const NAV_ITEMS = ['Work', 'Services', 'Process', 'Clients', 'About', 'Contact'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <nav id="top" className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <a href="#top" className="nav-brand">
        <img src="/assets/stencil-logo-lockup.png" alt="Stencil Engineering Pvt Ltd" className="nav-logo" />
      </a>
      <div className="nav-links">
        {NAV_ITEMS.map(item => (
          <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
        ))}
      </div>
      <div className="nav-cta">
        <button className="nav-btn"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
          Contact Us →
        </button>
      </div>
    </nav>
  );
}
