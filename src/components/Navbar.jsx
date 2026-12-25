import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/services', label: 'Layanan' },
  { to: '/about', label: 'Tentang Kami' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handle = () => setIsScrolled(window.scrollY > 36);
    handle();
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  // Tutup menu mobile otomatis setiap pindah halaman
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleContactClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById('kontak');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('kontak');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <nav id="navbar" className={`${isScrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <Link to="/" className="nav-logo">
        <img src="/logo-mark.png" alt="ARRIVAR" />
        <span>ARRIVAR<em>.id</em></span>
      </Link>

      <ul className="nav-links">
        {NAV_LINKS.map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={location.pathname === link.to ? 'active' : ''}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <a href="#kontak" onClick={handleContactClick} className="nav-cta">
            Hubungi Kami
          </a>
        </li>
      </ul>

      <button
        type="button"
        className={`nav-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`nav-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={location.pathname === link.to ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <a href="#kontak" onClick={handleContactClick} className="nav-cta mobile-cta">
          Hubungi Kami →
        </a>
      </div>
    </nav>
  );
}